import { useEffect } from 'react';

/**
 * Lightweight scroll reveal: adds `.reveal` to section children / cards and
 * `.revealed` as they enter the viewport. Uses IntersectionObserver only —
 * animates transform/opacity (GPU-accelerated), honors prefers-reduced-motion.
 */
export function useScrollReveal(dep?: unknown) {
  useEffect(() => {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}
