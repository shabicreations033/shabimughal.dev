import { useCallback, useEffect, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal';

// Testimonials: shows up to three at a time (two on tablets, one on phones). The previous / next
// buttons, the arrow keys and a swipe all slide the row by one card; the row glides with the same
// easing as the rest of the site and the cards that leave the window fade out. Nothing loops:
// the buttons dim at either end. Styles: `.tslider-*` in index.css.

const AUTOPLAY_MS = 4500;

function perView() {
  if (typeof window === 'undefined' || !window.matchMedia) return 3;
  if (window.matchMedia('(max-width: 768px)').matches) return 1;
  if (window.matchMedia('(max-width: 1000px)').matches) return 2;
  return 3;
}

export default function TestimonialSlider({ items }) {
  const n = items.length;
  const [per, setPer] = useState(perView);
  const [index, setIndex] = useState(0);
  const drag = useRef(null);
  const [rootRef, inView] = useReveal();
  const [hold, setHold] = useState(false); // hover / keyboard focus / touch pauses autoplay
  const [tabVisible, setTabVisible] = useState(true);
  const max = Math.max(0, n - per);

  useEffect(() => {
    const onResize = () => setPer(perView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setIndex((i) => Math.min(i, max));
  }, [max]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Autoplay: glide one card at a time, and after the last position glide back to the first. A fresh
  // timer starts after every move, so a manual click restarts the countdown. Paused while the visitor
  // hovers, focuses or touches the slider, while the tab is hidden, and for reduced-motion visitors.
  useEffect(() => {
    const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!inView || hold || !tabVisible || reduced || max === 0) return undefined;
    const id = setTimeout(() => setIndex((i) => (i >= max ? 0 : i + 1)), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, inView, hold, tabVisible, max]);

  const go = useCallback((d) => setIndex((i) => Math.min(max, Math.max(0, i + d))), [max]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  const from = index + 1;
  const to = Math.min(n, index + per);

  return (
    <div
      ref={rootRef}
      className="tslider"
      style={{ '--per': per, '--i': index }}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onTouchStart={() => setHold(true)}
      onTouchEnd={() => setHold(false)}
    >
      <div
        className="tslider-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div className="tslider-track">
          {items.map((t, i) => {
            const visible = i >= index && i < index + per;
            return (
              <figure key={t.name + i} className={`testimonial-card tslider-card${visible ? '' : ' is-out'}`} aria-hidden={!visible}>
                {t.topic && <p className="tslider-topic">{t.topic}</p>}
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="tslider-controls">
        <span className="tslider-count" aria-live="polite">
          {String(from).padStart(2, '0')}{to > from ? `–${String(to).padStart(2, '0')}` : ''} / {String(n).padStart(2, '0')}
        </span>
        <div className="cert-arrows">
          <button type="button" className="cert-arrow" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous testimonials">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className="cert-arrow" onClick={() => go(1)} disabled={index >= max} aria-label="Next testimonials">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
