import { useEffect } from 'react';
import { gsap } from '../lib/gsap.js';
import { subscribePointer } from '../lib/pointer.js';
import { motionScale } from '../lib/env.js';

/**
 * Cursor-driven multi-layer parallax.
 * Every element inside `scopeRef` with data-depth="0…2" drifts
 * opposite to the cursor — deeper layers travel further.
 * Smoothing comes from gsap.quickTo (interpolated on GSAP's rAF ticker).
 */
export function useMouseParallax(scopeRef, { strength = 38, rotate = false } = {}) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const scale = motionScale();
    if (!scale) return;

    const items = Array.from(scope.querySelectorAll('[data-depth]')).map((el) => {
      const depth = parseFloat(el.dataset.depth) || 0.5;
      const dur = 1.1 + depth * 0.6;
      return {
        el,
        depth,
        x: gsap.quickTo(el, 'x', { duration: dur, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: dur, ease: 'power3.out' }),
        r: rotate ? gsap.quickTo(el, 'rotationZ', { duration: dur * 1.4, ease: 'power3.out' }) : null,
      };
    });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '10%' });
    io.observe(scope);

    const unsub = subscribePointer((p) => {
      if (!visible) return;
      const k = strength * scale * (p.type === 'touch' ? 0.4 : 1);
      for (const it of items) {
        it.x(-p.nx * it.depth * k);
        it.y(-p.ny * it.depth * k * 0.7);
        if (it.r) it.r(p.nx * it.depth * 2.2);
      }
    });

    return () => {
      unsub();
      io.disconnect();
      items.forEach((it) => gsap.killTweensOf(it.el, 'x,y,rotationZ'));
    };
  }, [scopeRef, strength, rotate]);
}
