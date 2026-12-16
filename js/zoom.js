// One click on an image wrapped in a[data-zoom] grows it into a full-screen, full-resolution view.
// Without JavaScript the link opens the image itself.
(function () {
  var links = document.querySelectorAll('a[data-zoom]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var phone = window.matchMedia('(max-width: 767px)');

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Full-size image');
  dialog.innerHTML =
    '<div class="lightbox-stage"><img alt="" decoding="async"></div>' +
    '<button type="button" class="lightbox-close" aria-label="Close the full-size image">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<p class="lightbox-hint"></p>';
  document.body.appendChild(dialog);

  var stage = dialog.querySelector('.lightbox-stage');
  var big = dialog.querySelector('img');
  var close = dialog.querySelector('.lightbox-close');
  var hint = dialog.querySelector('.lightbox-hint');
  var opener = null, closing = false;
  var loaded = {};

  // Fetch the full-resolution file early, so the large view is sharp at once.
  function preload(link) {
    var url = link.href;
    if (loaded[url]) return;
    loaded[url] = new Image();
    loaded[url].decoding = 'async';
    loaded[url].src = url;
  }
  function preloadAll() { Array.prototype.forEach.call(links, preload); }
  if (document.readyState === 'complete') setTimeout(preloadAll, 300);
  else window.addEventListener('load', function () { setTimeout(preloadAll, 300); });

  // Grow the picture from its place on the page (or shrink it back).
  function travel(thumb, back) {
    if (reduceMotion.matches || !big.animate || !thumb) return null;
    var a = thumb.getBoundingClientRect(), b = big.getBoundingClientRect();
    if (!a.width || !b.width) return null;
    var from = 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width) + ')';
    var frames = [{ transform: from }, { transform: 'translate(0,0) scale(1)' }];
    var shade = [{ backgroundColor: 'rgba(9,16,30,0)' }, { backgroundColor: 'rgba(9,16,30,.92)' }];
    var timing = { duration: back ? 220 : 300, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'forwards' };
    big.style.transformOrigin = '0 0';
    dialog.animate(back ? shade.reverse() : shade, timing);
    return big.animate(back ? frames.reverse() : frames, timing);
  }

  function open(link) {
    opener = link;
    var thumb = link.querySelector('img');
    var url = link.href;
    big.alt = thumb ? thumb.alt : '';
    if (link.dataset.zoomWidth) {
      big.width = +link.dataset.zoomWidth;
      big.height = +link.dataset.zoomHeight;
    }
    // Show the picture that is already on screen, and switch to the full file as soon as it is ready.
    var ready = loaded[url] && loaded[url].complete && loaded[url].naturalWidth;
    big.src = ready ? url : (thumb ? (thumb.currentSrc || thumb.src) : url);
    if (!ready) {
      preload(link);
      loaded[url].addEventListener('load', function () {
        if (dialog.open && opener === link) big.src = url;
      }, { once: true });
    }
    hint.textContent = phone.matches ? 'Tap the image to zoom in.' : 'Click anywhere or press Esc to close.';
    dialog.classList.remove('is-zoomed');
    big.getAnimations && big.getAnimations().forEach(function (x) { x.cancel(); });
    dialog.showModal();
    close.focus({ preventScroll: true });
    travel(thumb, false);
  }

  function shut() {
    if (!dialog.open || closing) return;
    var thumb = opener && opener.querySelector('img');
    var anim = dialog.classList.contains('is-zoomed') ? null : travel(thumb, true);
    if (!anim) { dialog.close(); return; }
    closing = true;
    anim.onfinish = function () { closing = false; dialog.close(); };
  }

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('pointerenter', function () { preload(link); });
    link.addEventListener('focus', function () { preload(link); });
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(link);
    });
  });

  // On a phone the fitted picture is small, so a tap zooms in around the tapped point.
  // On a larger screen the fitted picture is already the full view, so a click closes it.
  big.addEventListener('click', function (event) {
    if (!phone.matches) { shut(); return; }
    var r = big.getBoundingClientRect();
    var fx = (event.clientX - r.left) / r.width, fy = (event.clientY - r.top) / r.height;
    if (dialog.classList.toggle('is-zoomed')) {
      requestAnimationFrame(function () {
        stage.scrollLeft = fx * stage.scrollWidth - stage.clientWidth / 2;
        stage.scrollTop = fy * stage.scrollHeight - stage.clientHeight / 2;
      });
    }
  });
  close.addEventListener('click', shut);
  stage.addEventListener('click', function (event) { if (event.target === stage) shut(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) shut(); });
  dialog.addEventListener('cancel', function (event) { event.preventDefault(); shut(); });
  dialog.addEventListener('close', function () {
    dialog.classList.remove('is-zoomed');
    big.getAnimations && big.getAnimations().forEach(function (x) { x.cancel(); });
    dialog.getAnimations && dialog.getAnimations().forEach(function (x) { x.cancel(); });
    if (opener) opener.focus({ preventScroll: true });
  });
})();
