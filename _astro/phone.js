/* Small motion layer on top of floors.js
   - work cards rise in as they scroll into view
   Nothing here runs when the visitor asks for reduced motion. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;

  const cards = [...document.querySelectorAll('.vwall .vw')];
  if (cards.length) {
    root.classList.add('mot');
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
    cards.forEach((c) => io.observe(c));
  }
})();
