import { gsap, ScrollTrigger } from './gsap.js';
import { setTheme } from './theme.js';
import { prefersReducedMotion } from './env.js';

/**
 * Declarative scroll animations. Call inside a gsap.context() so
 * everything is reverted when the page unmounts.
 *
 *  data-reveal="lines"   → each .line-inner slides up from a mask
 *  data-fade             → fade + rise   (data-delay="0.2")
 *  data-stagger          → children fade + rise in sequence
 *  data-mask             → image wipes open, inner image settles from 1.25 scale
 *  data-speed="0.3"      → scroll parallax (uses CSS `translate` so it never
 *                          fights the mouse parallax, which uses `transform`)
 *  data-zoom             → image scales 1.18 → 1 while scrolling past
 *  data-words            → words brighten one by one while scrolling
 *  data-theme            → root colours tween to this environment
 */
export function initScrollFX(scope = document) {
  const q = (s) => Array.from(scope.querySelectorAll(s));
  const reduced = prefersReducedMotion();

  q('[data-reveal="lines"]').forEach((el) => {
    const inners = el.querySelectorAll('.line-inner');
    gsap.fromTo(
      inners,
      { yPercent: 115, rotate: 2.5 },
      {
        yPercent: 0,
        rotate: 0,
        duration: reduced ? 0 : 1.3,
        ease: 'expo.out',
        stagger: 0.09,
        delay: parseFloat(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: 'top 88%' },
      }
    );
  });

  q('[data-fade]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: reduced ? 0 : 1.2,
        ease: 'power3.out',
        delay: parseFloat(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: 'top 90%' },
      }
    );
  });

  q('[data-stagger]').forEach((el) => {
    gsap.fromTo(
      el.children,
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: reduced ? 0 : 1,
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      }
    );
  });

  q('[data-mask]').forEach((el) => {
    const inner = el.querySelector('img');
    const dir = el.dataset.mask || 'up';
    const from = {
      up: 'inset(100% 0% 0% 0%)',
      down: 'inset(0% 0% 100% 0%)',
      left: 'inset(0% 0% 0% 100%)',
      right: 'inset(0% 100% 0% 0%)',
      center: 'inset(50% 50% 50% 50%)',
    }[dir] || 'inset(100% 0% 0% 0%)';
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
    tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: reduced ? 0 : 1.5, ease: 'expo.inOut' });
    if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: reduced ? 0 : 1.9, ease: 'expo.out' }, 0.15);
  });

  if (!reduced) {
    q('[data-speed]').forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0.2;
      const dist = speed * window.innerHeight * 0.5;
      gsap.fromTo(
        el,
        { '--sy': `${dist}px` },
        {
          '--sy': `${-dist}px`,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    q('[data-zoom]').forEach((el) => {
      const target = el.querySelector('img') || el;
      gsap.fromTo(
        target,
        { scale: 1.2 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
      );
    });
  }

  q('[data-words]').forEach((el) => {
    gsap.fromTo(
      el.querySelectorAll('.w'),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      }
    );
  });

  q('[data-theme]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && setTheme(el.dataset.theme),
    });
  });
}
