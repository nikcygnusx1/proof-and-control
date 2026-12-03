// Minimal, dependency-free enhancements.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal sections on scroll.
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.band > .wrap, .closing > .wrap, .hero-copy, .file-card');
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Header state on scroll.
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () {
      if (window.scrollY > 8) { head.style.boxShadow = '0 1px 0 rgba(17,20,26,.06)'; }
      else { head.style.boxShadow = 'none'; }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Close other FAQ items when one opens.
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        items.forEach(function (other) { if (other !== d) other.open = false; });
      }
    });
  });
})();
