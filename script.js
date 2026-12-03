(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* progress bar */
  var bar = document.getElementById('progressBar');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = p.toFixed(2) + '%';
    var dock = document.getElementById('dock');
    if (dock) dock.classList.toggle('show', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* menu */
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuBtn');
  var dockIndex = document.getElementById('dockIndex');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Index';
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn) menuBtn.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });
  if (dockIndex) dockIndex.addEventListener('click', function () { setMenu(true); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  /* exhibits */
  document.querySelectorAll('[data-exhibit]').forEach(function (ex) {
    var btn = ex.querySelector('.exhibit-head');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = ex.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* reveal */
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.sec-head, .practice, .finding, .deliver-left, .deliver-list, .matrix, .method, .fee-table, .sig-copy, .record');
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
