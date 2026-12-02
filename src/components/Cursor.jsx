import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from '../lib/gsap.js';
import { isFinePointer } from '../lib/env.js';

/**
 * Minimal custom cursor: a dot + a lagging ring.
 * Any element with data-cursor="view|drag|link|hide" changes its state;
 * data-cursor-text overrides the label.
 */
const LABELS = { view: 'View project', drag: 'Drag', open: 'Open', top: 'Top', arrow: '↗' };

export default function Cursor() {
  const root = useRef(null);
  const ring = useRef(null);
  const dot = useRef(null);
  const [state, setState] = useState({ type: 'default', text: '' });
  const [enabled] = useState(isFinePointer);
  const location = useLocation();

  // reset state on route change (hovered element is gone)
  useEffect(() => setState({ type: 'default', text: '' }), [location.pathname]);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add('has-cursor');

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' });

    let last = '';
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      root.current.classList.remove('is-hidden');
    };
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor]');
      let next = { type: 'default', text: '' };
      if (t) next = { type: t.dataset.cursor, text: t.dataset.cursorText || LABELS[t.dataset.cursor] || '' };
      else if (e.target.closest?.('a, button, [role="button"]')) next = { type: 'link', text: '' };
      const key = next.type + next.text;
      if (key !== last) {
        last = key;
        setState(next);
      }
    };
    const leave = () => root.current.classList.add('is-hidden');
    const down = () => root.current.classList.add('is-down');
    const up = () => root.current.classList.remove('is-down');

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      html.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={root} className="cursor is-hidden" data-state={state.type} aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <div className="cursor-ring-inner">
          <span className="cursor-label">{state.text}</span>
        </div>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
