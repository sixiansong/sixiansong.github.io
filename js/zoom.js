// One click on a picture or a chart grows it into a full-screen view (css/zoom.css).
// - a[data-zoom]: a link to a larger file (without JavaScript the link opens that file);
// - every other picture inside a <figure>;
// - every <figure> that holds a chart or diagram instead of a picture: a copy of it is shown, scaled up.
// Add data-no-zoom to a figure to leave it out.
(function () {
  if (typeof HTMLDialogElement !== 'function' || !document.querySelector('figure, a[data-zoom]')) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var phone = window.matchMedia('(max-width: 767px)');
  var SKIP = '.site-header, nav, footer, [aria-hidden="true"], [data-no-zoom], .video-block, .stepper-thumbs';
  var ICON = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML =
    '<div class="lightbox-stage"></div>' +
    '<button type="button" class="lightbox-close" aria-label="Close the enlarged view">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous step"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next step"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
    '<p class="lightbox-hint"></p>';
  document.body.appendChild(dialog);
  var stage = dialog.querySelector('.lightbox-stage');
  var closeBtn = dialog.querySelector('.lightbox-close');
  var hint = dialog.querySelector('.lightbox-hint');
  var navPrev = dialog.querySelector('.lightbox-prev');
  var navNext = dialog.querySelector('.lightbox-next');

  var current = null;   // the open target
  var shown = null;     // the element in the stage: an <img> or the white sheet
  var copy = null, sheetPad = 0, scale = 1, closing = false;
  var cache = {};

  function preload(url) {
    if (!url || cache[url]) return cache[url];
    cache[url] = new Image();
    cache[url].decoding = 'async';
    cache[url].src = url;
    return cache[url];
  }
  function isReady(url) { var im = cache[url]; return im && im.complete && im.naturalWidth > 0; }
  function labelOf(el) {
    var fig = el.closest('figure');
    var cap = fig && fig.querySelector('figcaption, h3, .chart-title');
    var img = el.tagName === 'IMG' ? el : el.querySelector('img');
    var text = (img && img.alt) || (cap && cap.textContent) || '';
    return text.replace(/\s+/g, ' ').trim().slice(0, 140);
  }

  function addBadge(host, place, label) {
    host.classList.add('zoom-host');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'zoom-badge';
    b.setAttribute('aria-label', 'Enlarge' + (label ? ': ' + label : ''));
    b.innerHTML = ICON + '<span class="zoom-badge-text">Full size</span>';
    if (place === 'top') { b.style.top = '10px'; b.style.bottom = 'auto'; }
    host.appendChild(b);
    var w = host.getBoundingClientRect().width;
    if (w && w < 420) b.classList.add('is-small');
    if (place === 'top' && w && w < 420) b.classList.add('is-corner');
    return b;
  }

  // ---------- find the targets ----------
  var targets = [];

  // 1. Links to a larger file
  Array.prototype.forEach.call(document.querySelectorAll('a[data-zoom]'), function (link) {
    var from = link.dataset.zoomFrom ? document.querySelector(link.dataset.zoomFrom) : null;
    var t = {
      kind: 'image', src: link.href, from: from || link,
      thumb: (from || link).querySelector ? (from || link).querySelector('img') : null,
      w: +link.dataset.zoomWidth || 0, h: +link.dataset.zoomHeight || 0,
      label: labelOf(from || link), opener: link
    };
    targets.push(t);
    link.addEventListener('pointerenter', function () { preload(t.src); });
    link.addEventListener('focus', function () { preload(t.src); });
    link.addEventListener('touchstart', function () { preload(t.src); }, { passive: true });
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(t, link);
    });
    if (!from && link.querySelector('img') && !link.querySelector('.zoom-badge')) {
      var badge = addBadge(link, 'bottom', t.label);
      badge.tabIndex = -1;        // the link itself is the keyboard target
      badge.setAttribute('aria-hidden', 'true');
    }
  });

  // 2. Pictures in figures
  Array.prototype.forEach.call(document.querySelectorAll('figure img'), function (img) {
    if (img.closest('a') || img.closest(SKIP)) return;
    var pic = img.closest('picture') || img;
    var host = img.closest('.shot');
    if (!host) {
      // A wrapper the size of the picture, so the button sits on the picture's corner.
      // Full-width pictures get a full-width wrapper; narrower, centred ones get a shrink-wrapped one.
      var narrower = img.getBoundingClientRect().width < pic.parentNode.getBoundingClientRect().width - 4 &&
        getComputedStyle(img).width !== '100%';
      host = document.createElement('span');
      host.className = 'zoom-host';
      host.style.display = 'block';
      if (narrower) {
        host.style.width = 'fit-content';
        host.style.maxWidth = '100%';
        host.style.marginInline = 'auto';
      }
      pic.parentNode.insertBefore(host, pic);
      host.appendChild(pic);
    }
    var t = { kind: 'image', img: img, from: host, thumb: img, label: labelOf(img), group: img.closest('.stepper') };
    targets.push(t);
    host.setAttribute('data-zoomable', '');
    var badge = addBadge(host, 'bottom', t.label);
    host.addEventListener('click', function (event) {
      if (event.target.closest('a, input, select, textarea, label')) return;
      open(t, badge);
    });
  });

  // 3. Charts and diagrams drawn in the page
  Array.prototype.forEach.call(document.querySelectorAll('figure'), function (fig) {
    if (fig.querySelector('img, picture, video, blockquote, a[data-zoom]') || fig.closest(SKIP)) return;
    if (fig.parentElement.closest('figure')) return;
    var r = fig.getBoundingClientRect();
    if (r.width < 150 || r.height < 60) return;
    var t = { kind: 'node', node: fig, from: fig, label: labelOf(fig) };
    targets.push(t);
    fig.setAttribute('data-zoomable', '');
    var badge = addBadge(fig, 'top', t.label);
    fig.addEventListener('click', function (event) {
      if (event.target.closest('a, input, select, textarea, label, button:not(.zoom-badge)')) return;
      open(t, badge);
    });
  });

  if (!targets.length) return;

  // Pictures in the same step viewer can be browsed with arrows in the large view.
  targets.forEach(function (t) {
    if (!t.group) return;
    t.siblings = targets.filter(function (x) { return x.group === t.group; });
    t.index = t.siblings.indexOf(t);
  });

  // ---------- open and close ----------
  function travel(fromRect, toEl, inner, back) {
    if (reduceMotion.matches || !toEl.animate || !fromRect || !fromRect.width) return null;
    var b = toEl.getBoundingClientRect();
    var ir = inner ? inner.getBoundingClientRect() : b;
    if (!ir.width) return null;
    var k = fromRect.width / ir.width;
    var tx = fromRect.left - (b.left + (ir.left - b.left) * k);
    var ty = fromRect.top - (b.top + (ir.top - b.top) * k);
    var frames = [{ transform: 'translate(' + tx + 'px,' + ty + 'px) scale(' + k + ')' }, { transform: 'translate(0,0) scale(1)' }];
    var shade = [{ backgroundColor: 'rgba(9,16,30,0)' }, { backgroundColor: 'rgba(9,16,30,.92)' }];
    var timing = { duration: back ? 220 : 300, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'forwards' };
    toEl.style.transformOrigin = '0 0';
    dialog.animate(back ? shade.reverse() : shade, timing);
    return toEl.animate(back ? frames.reverse() : frames, timing);
  }

  function layoutNode(zoomed) {
    var w = current.nodeW, h = current.nodeH;
    var availW = stage.clientWidth - (phone.matches ? 20 : 40);
    var availH = stage.clientHeight - 104;
    var s = phone.matches ? Math.min(availW / (w + 2 * sheetPad), 3) : Math.min(availW / (w + 2 * sheetPad), availH / (h + 2 * sheetPad), 3);
    if (zoomed) s = s * 2;
    scale = Math.max(s, 0.2);
    shown.style.width = (w + 2 * sheetPad) * scale + 'px';
    shown.style.height = (h + 2 * sheetPad) * scale + 'px';
    copy.style.transform = 'translate(' + sheetPad * scale + 'px,' + sheetPad * scale + 'px) scale(' + scale + ')';
  }

  // A copy of a chart: ids made unique, so the page keeps one of each.
  function makeCopy(node) {
    var c = node.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll('.zoom-badge, script'), function (x) { x.remove(); });
    var ids = {};
    Array.prototype.forEach.call(c.querySelectorAll('[id]'), function (x) { ids[x.id] = x.id + '-zoom'; x.id = ids[x.id]; });
    if (c.id) c.removeAttribute('id');
    if (Object.keys(ids).length) {
      Array.prototype.forEach.call(c.querySelectorAll('*'), function (x) {
        Array.prototype.forEach.call(x.attributes, function (a) {
          if (a.value.indexOf('#') < 0) return;
          var v = a.value.replace(/#([A-Za-z][\w:.-]*)/g, function (m, id) { return ids[id] ? '#' + ids[id] : m; });
          if (v !== a.value) x.setAttribute(a.name, v);
        });
      });
    }
    c.removeAttribute('data-zoomable');
    c.classList.remove('zoom-host');
    c.classList.add('lightbox-copy');
    c.setAttribute('aria-hidden', 'true');
    c.style.width = node.getBoundingClientRect().width + 'px';
    return c;
  }

  function open(t, opener) {
    if (dialog.open) return;
    current = t;
    current.opener = opener || current.opener;
    closing = false;
    dialog.classList.remove('is-zoomed', 'is-tall');
    dialog.setAttribute('aria-label', 'Enlarged view' + (t.label ? ': ' + t.label : ''));
    stage.innerHTML = '';
    var fromRect = t.from.getBoundingClientRect();

    dialog.classList.remove('has-nav');
    if (t.kind === 'node') {
      // The dialog sits next to the figure while open, so the copy keeps the page's styles for it.
      t.node.parentNode.insertBefore(dialog, t.node.nextSibling);
      var r = t.node.getBoundingClientRect();
      t.nodeW = r.width; t.nodeH = r.height;
      sheetPad = 22;
      shown = document.createElement('div');
      shown.className = 'lightbox-sheet';
      copy = makeCopy(t.node);
      shown.appendChild(copy);
      stage.appendChild(shown);
      hint.textContent = phone.matches ? 'Tap the chart to zoom in.' : 'Click anywhere or press Esc to close.';
      dialog.showModal();
      layoutNode(false);
      closeBtn.focus({ preventScroll: true });
      travel(fromRect, shown, copy, false);
      return;
    }

    shown = document.createElement('img');
    shown.className = 'lightbox-img';
    shown.decoding = 'async';
    setImage(t);
    stage.appendChild(shown);
    document.body.appendChild(dialog);
    dialog.showModal();
    closeBtn.focus({ preventScroll: true });
    stage.scrollTop = 0;
    travel(fromRect, shown, null, false);
  }

  function setImage(t) {
    var src = t.src || t.img.currentSrc || t.img.src;
    var thumb = t.thumb;
    var w = t.w || (t.img && (t.img.naturalWidth || +t.img.getAttribute('width'))) || 0;
    var h = t.h || (t.img && (t.img.naturalHeight || +t.img.getAttribute('height'))) || 0;
    shown.alt = t.label;
    if (w && h) { shown.width = w; shown.height = h; }
    dialog.classList.toggle('is-tall', !!(w && h && h / w > 1.15));
    // Show the picture already on screen while a larger file loads, when it has the same shape.
    var sameShape = thumb && thumb.naturalWidth && w && Math.abs(thumb.naturalHeight / thumb.naturalWidth - h / w) < 0.02;
    var ready = isReady(src) || !t.src;
    shown.src = ready ? src : (sameShape ? (thumb.currentSrc || thumb.src) : src);
    if (!ready) {
      preload(src).addEventListener('load', function () {
        if (dialog.open && current === t) shown.src = src;
      }, { once: true });
    }
    var many = t.siblings && t.siblings.length > 1;
    dialog.classList.toggle('has-nav', !!many);
    if (many) {
      navPrev.disabled = t.index === 0;
      navNext.disabled = t.index === t.siblings.length - 1;
    }
    hint.textContent = phone.matches ? 'Tap the image to zoom in.' :
      (dialog.classList.contains('is-tall') ? 'Scroll to see the rest. Click or press Esc to close.' :
      many ? 'Use the arrows or the arrow keys for the other steps. Click or press Esc to close.' : 'Click anywhere or press Esc to close.');
  }

  // Move to the previous or next step in the large view, and keep the page's step viewer in step.
  function step(delta) {
    if (!dialog.open || !current || !current.siblings) return;
    var next = current.siblings[current.index + delta];
    if (!next) return;
    var opener = current.opener;
    dialog.classList.remove('is-zoomed');
    current = next;
    current.opener = opener;
    setImage(next);
    stage.scrollTop = 0; stage.scrollLeft = 0;
    dialog.setAttribute('aria-label', 'Enlarged view' + (next.label ? ': ' + next.label : ''));
    // An arrow that has just become unusable would drop the focus out of the view.
    if (document.activeElement && document.activeElement.disabled) closeBtn.focus({ preventScroll: true });
    var dots = next.group.querySelectorAll('.stepper-dot');
    if (dots[next.index]) dots[next.index].click();
  }
  navPrev.addEventListener('click', function (event) { event.stopPropagation(); step(-1); });
  navNext.addEventListener('click', function (event) { event.stopPropagation(); step(1); });
  document.addEventListener('keydown', function (event) {
    if (!dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
  });

  function shut() {
    if (!dialog.open || closing) return;
    var anim = null;
    if (!dialog.classList.contains('is-zoomed') && stage.scrollTop < 4) {
      anim = travel(current.from.getBoundingClientRect(), shown, current.kind === 'node' ? copy : null, true);
    }
    if (!anim) { dialog.close(); return; }
    closing = true;
    anim.onfinish = function () { closing = false; dialog.close(); };
  }

  function zoomAt(event) {
    var r = shown.getBoundingClientRect();
    var fx = (event.clientX - r.left) / r.width, fy = (event.clientY - r.top) / r.height;
    var zoomed = dialog.classList.toggle('is-zoomed');
    if (current.kind === 'node') layoutNode(zoomed);
    if (zoomed) {
      requestAnimationFrame(function () {
        stage.scrollLeft = fx * stage.scrollWidth - stage.clientWidth / 2;
        stage.scrollTop = fy * stage.scrollHeight - stage.clientHeight / 2;
      });
    }
  }

  // Larger screens: a click closes. Phones: a tap zooms in further, since the fitted view is small.
  stage.addEventListener('click', function (event) {
    if (event.target === stage) { shut(); return; }
    if (phone.matches) zoomAt(event);
    else shut();
  });
  closeBtn.addEventListener('click', shut);
  dialog.addEventListener('click', function (event) { if (event.target === dialog) shut(); });
  dialog.addEventListener('cancel', function (event) { event.preventDefault(); shut(); });
  dialog.addEventListener('close', function () {
    dialog.classList.remove('is-zoomed', 'is-tall', 'has-nav');
    if (dialog.getAnimations) dialog.getAnimations().forEach(function (x) { x.cancel(); });
    stage.innerHTML = '';
    shown = copy = null;
    document.body.appendChild(dialog);
    var back = current && current.opener;
    current = null;
    if (back && back.focus) back.focus({ preventScroll: true });
  });
  window.addEventListener('resize', function () {
    if (dialog.open && current && current.kind === 'node') layoutNode(dialog.classList.contains('is-zoomed'));
  });

  // The DTP deck page is small: fetch its full file once the page has loaded.
  function preloadSmall() {
    targets.forEach(function (t) { if (t.src && t.opener && t.opener.hasAttribute('data-zoom-preload')) preload(t.src); });
  }
  if (document.readyState === 'complete') setTimeout(preloadSmall, 300);
  else window.addEventListener('load', function () { setTimeout(preloadSmall, 300); });
})();
