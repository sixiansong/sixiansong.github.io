// Phone menu: shows or hides the navigation on narrow screens.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  var narrow = window.matchMedia('(max-width: 40em)');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close menu' : 'Menu';
    nav.hidden = !open;
  }

  function sync() {
    if (narrow.matches) {
      setOpen(false);
    } else {
      nav.hidden = false;
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (event) {
    if (narrow.matches && event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && narrow.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  if (narrow.addEventListener) narrow.addEventListener('change', sync);
  sync();
})();
