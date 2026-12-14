// Step viewer: shows one step at a time in a horizontal scroll-snap track.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  Array.prototype.forEach.call(document.querySelectorAll('.stepper'), function (root) {
    var track = root.querySelector('.stepper-track');
    var items = root.querySelectorAll('.stepper-item');
    var dots = root.querySelectorAll('.stepper-dot');
    var thumbs = root.querySelectorAll('.stepper-thumb');
    var prev = root.querySelector('.stepper-prev');
    var next = root.querySelector('.stepper-next');
    var current = 0;

    function show(i) {
      current = i;
      Array.prototype.forEach.call(dots, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      Array.prototype.forEach.call(thumbs, function (t, k) { t.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      prev.disabled = i === 0;
      next.disabled = i === items.length - 1;
    }

    function go(i, instant) {
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: items[i].offsetLeft, behavior: (instant || reduce.matches) ? 'auto' : 'smooth' });
      show(i);
    }

    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    Array.prototype.forEach.call(dots, function (d, k) { d.addEventListener('click', function () { go(k); }); });
    Array.prototype.forEach.call(thumbs, function (t, k) { t.addEventListener('click', function () { go(k); }); });

    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) show(Array.prototype.indexOf.call(items, en.target));
        });
      }, { root: track, threshold: 0.6 });
      Array.prototype.forEach.call(items, function (it) { io.observe(it); });
    }

    window.addEventListener('resize', function () { go(current, true); });
    show(0);
  });
})();
