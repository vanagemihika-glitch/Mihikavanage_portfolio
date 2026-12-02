import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { isFinePointer, prefersReducedMotion } from '../lib/env.js';
import '../styles/about-journey.css';

/**
 * ABOUT JOURNEY — the experience section of the About page (About page only).
 *
 * Two columns (desktop): a numbered editorial index of roles on the LEFT, each
 * row closed by a thin divider; the heading and its subtitle on the RIGHT.
 * Phones: heading first, then the index.
 *
 * Motion (GSAP, plays once when the section enters view — never replays):
 *   dividers draw left → right · numbers and row text fade up in sequence ·
 *   heading lines rise out of masks · subtitle follows just after.
 * Interaction: hover (or tap on touch) highlights a row — the others dim, its
 *   text eases sideways and its divider lights up and extends across. A very
 *   small cursor parallax drifts the two columns in opposite directions.
 *
 * Self-contained: own state, own GSAP context, listeners only on its own
 * section, styles under `abj-` in about-journey.css.
 */
export default function AboutJourney({ items, heading, subtitle }) {
  const root = useRef(null);
  const [active, setActive] = useState(-1); // row highlighted by tap / keyboard
  const [hovered, setHovered] = useState(-1); // row under the mouse
  const lit = hovered >= 0 ? hovered : active;

  useLayoutEffect(() => {
    const el = root.current;
    const list = el.querySelector('.abj-list');
    const head = el.querySelector('.abj-head');
    let cleanupPointer = () => {};

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return; // everything simply shows, as laid out

      const lines = el.querySelectorAll('.abj-line');
      const nos = el.querySelectorAll('.abj-no');
      const rowText = el.querySelectorAll('.abj-row-text');
      const headLines = el.querySelectorAll('.abj-h-in');
      const sub = el.querySelector('.abj-sub');

      gsap.set(lines, { scaleX: 0 });
      gsap.set([nos, rowText], { autoAlpha: 0, y: 18 });
      gsap.set(headLines, { yPercent: 110, autoAlpha: 0 });
      gsap.set(sub, { autoAlpha: 0, y: 16 });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        // hand transforms back to CSS so the hover transitions work untouched
        onComplete: () => gsap.set([nos, rowText, sub], { clearProps: 'transform,opacity,visibility' }),
      });
      tl.to(lines, { scaleX: 1, duration: 1.1, ease: 'expo.inOut', stagger: 0.12 }, 0)
        .to(nos, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.2)
        .to(rowText, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.3)
        .to(headLines, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09 }, 0.1)
        .to(sub, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.55);

      // once only: scrolling back up and down again never replays it
      ScrollTrigger.create({ trigger: el, start: 'top 75%', once: true, onEnter: () => tl.play() });

      // restrained cursor parallax: the columns drift a few px in opposite directions
      if (isFinePointer()) {
        const hx = gsap.quickTo(head, 'x', { duration: 1.2, ease: 'power3.out' });
        const hy = gsap.quickTo(head, 'y', { duration: 1.2, ease: 'power3.out' });
        const lx = gsap.quickTo(list, 'x', { duration: 1.2, ease: 'power3.out' });
        const ly = gsap.quickTo(list, 'y', { duration: 1.2, ease: 'power3.out' });
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5; // −0.5 … 0.5
          const py = (e.clientY - r.top) / r.height - 0.5;
          hx(px * 14);
          hy(py * 10);
          lx(px * -6);
          ly(py * -4);
        };
        const onLeave = () => {
          hx(0);
          hy(0);
          lx(0);
          ly(0);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanupPointer = () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        };
      }
    }, el);

    return () => {
      cleanupPointer();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className={`abj${lit >= 0 ? ' has-lit' : ''}`}>
      <ol className="abj-list" onMouseLeave={() => setHovered(-1)}>
        {items.map((it, i) => (
          <li
            key={`${it.role}-${it.org}`}
            className={`abj-row${lit === i ? ' is-lit' : ''}`}
            tabIndex={0}
            onMouseEnter={() => isFinePointer() && setHovered(i)}
            onClick={() => setActive((a) => (a === i ? -1 : i))} /* tap on touch */
            // keyboard focus only (a click also focuses, and would undo the tap)
            onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(i)}
            onBlur={() => setActive((a) => (a === i ? -1 : a))}
          >
            <span className="abj-no mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="abj-row-text">
              <span className="abj-role">{it.role}</span>
              <span className="abj-org">{it.org}</span>
              <span className="abj-date mono">{it.date}</span>
            </span>
            <span className="abj-line" aria-hidden="true">
              <span className="abj-line-hi" />
            </span>
          </li>
        ))}
      </ol>

      <div className="abj-head">
        <h2 className="abj-h" aria-label={heading.join(' ')}>
          {heading.map((l) => (
            <span key={l} className="abj-h-line" aria-hidden="true">
              <span className="abj-h-in">{l}</span>
            </span>
          ))}
        </h2>
        <p className="abj-sub">{subtitle}</p>
      </div>
    </div>
  );
}
