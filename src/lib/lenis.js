import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';
import { prefersReducedMotion } from './env.js';

let lenis = null;
const raf = (time) => lenis && lenis.raf(time * 1000);

export function initLenis() {
  if (lenis) return lenis;
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !prefersReducedMotion(),
    wheelMultiplier: 0.95,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function destroyLenis() {
  if (!lenis) return;
  gsap.ticker.remove(raf);
  lenis.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

/** Smoothly scroll to a selector, element or number. */
export function scrollToTarget(target, opts = {}) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, ...opts });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (typeof el === 'number') window.scrollTo({ top: el, behavior: opts.immediate ? 'auto' : 'smooth' });
  else if (el) el.scrollIntoView({ behavior: opts.immediate ? 'auto' : 'smooth' });
}

export function resetScroll() {
  window.scrollTo(0, 0);
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
}
