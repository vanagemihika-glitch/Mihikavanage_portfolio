const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

/** True on devices with a precise hovering pointer (mouse / trackpad). */
export const isFinePointer = () => mq('(hover: hover) and (pointer: fine)');
export const isTouch = () => !isFinePointer();
export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)');

/** Motion intensity scales down on tablet / mobile. */
export function motionScale() {
  if (typeof window === 'undefined') return 1;
  const w = window.innerWidth;
  if (prefersReducedMotion()) return 0;
  if (w < 768) return 0.35;
  if (w < 1100) return 0.6;
  return 1;
}
