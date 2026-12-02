/**
 * Shared pointer store. One listener for the whole site.
 * nx / ny are normalised to -1 … 1 around the viewport centre.
 */
const state = { x: 0, y: 0, nx: 0, ny: 0, type: 'mouse' };
const subs = new Set();
let bound = false;

function onMove(e) {
  state.x = e.clientX;
  state.y = e.clientY;
  state.nx = (e.clientX / window.innerWidth) * 2 - 1;
  state.ny = (e.clientY / window.innerHeight) * 2 - 1;
  state.type = e.pointerType || 'mouse';
  subs.forEach((fn) => fn(state));
}

export function subscribePointer(fn) {
  if (!bound && typeof window !== 'undefined') {
    window.addEventListener('pointermove', onMove, { passive: true });
    bound = true;
  }
  subs.add(fn);
  return () => subs.delete(fn);
}

export const pointer = state;
