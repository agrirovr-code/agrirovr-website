import { useLayoutEffect } from 'react';

/**
 * Lightweight scroll reveal: adds `.reveal` to section children / cards and
 * `.revealed` as they enter the viewport. Uses IntersectionObserver only —
 * animates transform/opacity (GPU-accelerated), honors prefers-reduced-motion.
 */
export function useScrollReveal(dep?: unknown) {
  // Layout effect: hide targets before first paint so they don't flash.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.section > .container > *, .closing-cta .container > *, .page-hero > .container > *, .products-hero .container > *, .detail-row, .form-wrap, .map-frame, .ecosystem-figure, footer .footer-grid > div'
      )
    );

    targets.forEach((el) => el.classList.add('reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      // The tall top margin counts anything already scrolled past as visible,
      // so fast scrolling or jumping down the page never leaves blank sections.
      { threshold: 0.05, rootMargin: '100000px 0px -40px 0px' }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}
