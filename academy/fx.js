/* ALMOHANDIS — interaction layer: ripple, 3D tilt, reveal, page transitions */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ripple on buttons ---------- */
  document.addEventListener('pointerdown', function (ev) {
    if (reduce) return;
    var el = ev.target.closest('.btn, [data-ripple]');
    if (!el) return;
    var r = el.getBoundingClientRect();
    var span = document.createElement('span');
    span.className = 'ripple';
    span.style.left = (ev.clientX - r.left) + 'px';
    span.style.top = (ev.clientY - r.top) + 'px';
    el.appendChild(span);
    setTimeout(function () { span.remove(); }, 640);
  }, { passive: true });

  /* ---------- 3D tilt ---------- */
  var MAX = 8;
  function bindTilt(root) {
    if (reduce) return;
    (root || document).querySelectorAll('[data-tilt]:not([data-tilt-bound])').forEach(function (el) {
      el.setAttribute('data-tilt-bound', '1');
      var raf = null, tx = 0, ty = 0;
      function apply() {
        raf = null;
        el.style.transform = 'perspective(900px) rotateX(' + ty.toFixed(2) + 'deg) rotateY(' + tx.toFixed(2) + 'deg) translateZ(0)';
      }
      function move(ev) {
        var p = ev.touches ? ev.touches[0] : ev;
        var r = el.getBoundingClientRect();
        var px = (p.clientX - r.left) / r.width - 0.5;
        var py = (p.clientY - r.top) / r.height - 0.5;
        tx = px * MAX * 2;
        ty = -py * MAX * 2;
        if (!raf) raf = requestAnimationFrame(apply);
      }
      function reset() {
        el.classList.remove('tilting');
        el.style.transform = '';
      }
      el.addEventListener('pointerenter', function () { el.classList.add('tilting'); });
      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', reset);
      el.addEventListener('pointercancel', reset);
      el.addEventListener('blur', reset, true);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;

  function bindReveal(root) {
    var els = (root || document).querySelectorAll('.reveal:not(.in)');
    if (!io) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    els.forEach(function (e, i) { e.style.transitionDelay = (i % 6) * 40 + 'ms'; io.observe(e); });
  }

  function refresh() { bindTilt(); bindReveal(); }

  window.FX = { refresh: refresh };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh);
  else refresh();
  window.addEventListener('hashchange', function () { setTimeout(refresh, 30); });
})();
