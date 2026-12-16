// Full-size view for images wrapped in a[data-zoom]. Without JavaScript the link opens the image itself.
(function () {
  var links = document.querySelectorAll('a[data-zoom]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Full-size image');
  dialog.innerHTML =
    '<div class="lightbox-stage"><img alt=""></div>' +
    '<button type="button" class="lightbox-close" aria-label="Close the full-size image">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<p class="lightbox-hint">Click the image to zoom in. Press Esc to close.</p>';
  document.body.appendChild(dialog);

  var stage = dialog.querySelector('.lightbox-stage');
  var big = dialog.querySelector('img');
  var close = dialog.querySelector('.lightbox-close');
  var opener = null;

  function shut() { if (dialog.open) dialog.close(); }

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      var thumb = link.querySelector('img');
      big.src = link.getAttribute('href');
      big.alt = thumb ? thumb.alt : '';
      if (link.dataset.zoomWidth) {
        big.width = +link.dataset.zoomWidth;
        big.height = +link.dataset.zoomHeight;
      }
      dialog.classList.remove('is-zoomed');
      dialog.showModal();
      close.focus({ preventScroll: true });
    });
  });

  // Click the picture to switch between "fit to the screen" and the larger view.
  big.addEventListener('click', function (event) {
    var r = big.getBoundingClientRect();
    var fx = (event.clientX - r.left) / r.width, fy = (event.clientY - r.top) / r.height;
    var zoomed = dialog.classList.toggle('is-zoomed');
    if (zoomed) {
      requestAnimationFrame(function () {
        stage.scrollLeft = fx * stage.scrollWidth - stage.clientWidth / 2;
        stage.scrollTop = fy * stage.scrollHeight - stage.clientHeight / 2;
      });
    }
  });
  close.addEventListener('click', shut);
  // A click on the dark area around the picture closes the view.
  stage.addEventListener('click', function (event) { if (event.target === stage) shut(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) shut(); });
  dialog.addEventListener('close', function () {
    dialog.classList.remove('is-zoomed');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
