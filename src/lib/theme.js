import { gsap } from './gsap.js';

/**
 * The page background "breathes" between light and dark environments.
 * Each section declares data-theme="light|dark"; when it reaches the
 * middle of the viewport the root colour tokens tween to match.
 */
export const THEMES = {
  light: { '--bg': '#F4F3EF', '--fg': '#101010', '--muted': '#858585', '--line': 'rgba(16,16,16,0.14)', '--soft': '#D9D9D6' },
  dark: { '--bg': '#101010', '--fg': '#F4F3EF', '--muted': '#858585', '--line': 'rgba(244,243,239,0.14)', '--soft': '#292929' },
};

let current = 'light';

export function setTheme(name, immediate = false) {
  if (!THEMES[name]) return;
  if (name === current && !immediate) return;
  current = name;
  document.documentElement.dataset.theme = name;
  gsap.to(document.documentElement, {
    ...THEMES[name],
    duration: immediate ? 0 : 0.9,
    ease: 'power2.inOut',
    overwrite: 'auto',
  });
}
