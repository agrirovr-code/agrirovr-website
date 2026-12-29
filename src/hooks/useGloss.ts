import { useEffect } from 'react';

const GLOSSY = '.product-card, .flow-node, .journey-milestone-card, .why-item';

/** Feeds the pointer position to glossy cards so their highlight follows it. */
export function useGloss() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>(GLOSSY);
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
