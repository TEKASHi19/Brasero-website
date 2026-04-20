/* NOSOTROS JS — contador animado */
const nums = document.querySelectorAll('.number-item__val');
const numObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = parseInt(el.dataset.target), dur = 1800, start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = target;
    }
    requestAnimationFrame(tick);
    numObs.unobserve(el);
  });
}, { threshold: 0.5 });
nums.forEach(n => numObs.observe(n));
