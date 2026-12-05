import { TouchEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const AUTO_ADVANCE_MS = 3500;
const SWIPE_THRESHOLD_PX = 50;

type ProductCarouselProps = {
  images: string[];
  alt: string;
  badge?: string;
  variant?: 'detail' | 'card';
};

export function ProductCarousel({ images, alt, badge, variant = 'detail' }: ProductCarouselProps) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  const paused = expanded || hovered;

  const step = (direction: 1 | -1) => setIndex((i) => (i + direction + count) % count);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % count);
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded, count]);

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    step(delta < 0 ? 1 : -1);
  };

  const track = (className: string) => (
    <div className={className} style={{ transform: `translateX(-${index * 100}%)` }}>
      {images.map((src, i) => (
        <img key={src} src={src} alt={`${alt} ${i + 1}`} draggable={false} />
      ))}
    </div>
  );

  const dots = images.map((_, i) => (
    <button
      key={i}
      className={i === index ? 'active' : ''}
      onClick={() => setIndex(i)}
      aria-label={`Show image ${i + 1}`}
    />
  ));

  const viewer = (
    <div
      className="carousel-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} gallery`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="viewer-top">
        <span className="mono">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button className="viewer-close" onClick={() => setExpanded(false)} aria-label="Close gallery">
          <X size={22} />
        </button>
      </div>
      <div className="viewer-stage">
        <button className="viewer-arrow" onClick={() => step(-1)} aria-label="Previous image">
          <ChevronLeft size={26} />
        </button>
        <div className="viewer-window">{track('viewer-track')}</div>
        <button className="viewer-arrow" onClick={() => step(1)} aria-label="Next image">
          <ChevronRight size={26} />
        </button>
      </div>
      <div className="viewer-bottom">
        <span className="viewer-caption">{alt}</span>
        <div className="viewer-dots">{dots}</div>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`product-carousel ${variant}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {track('carousel-track')}
        {badge && <span className="carousel-badge mono">{badge}</span>}
        <div className="carousel-dots">{dots}</div>
        <button
          className="carousel-expand"
          onClick={() => setExpanded(true)}
          aria-label="View full size"
        >
          <Maximize2 size={18} />
        </button>
      </div>
      {expanded && createPortal(viewer, document.body)}
    </>
  );
}
