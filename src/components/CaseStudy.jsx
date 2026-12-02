import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { resetScroll, scrollToTarget } from '../lib/lenis.js';
import { setTheme } from '../lib/theme.js';
import { prefersReducedMotion } from '../lib/env.js';
import { useIntroDone } from './Intro.jsx';
import { TLink } from './Transition.jsx';
import { logoVars } from '../data/cases/_shared.js';
import '../styles/case-study.css';

/**
 * CASE STUDY — the shared editorial template used by every project page.
 * Layout: title + project info → wide image → sticky numbered index on the
 * left, sections on the right. All content comes from src/data/cases/<slug>.js.
 * Every class is prefixed `cx-` so nothing here touches the rest of the site.
 *
 * A section is { id, nav, heading, text, textLabel, layout?, blocks: [...] }.
 * Block types:
 *   { type: 'lead',    text, label }                 large paragraph (brief)
 *   { type: 'image',   src, ratio, caption, fit? }   one wide image
 *   { type: 'pair',    images: [img, img] }          two images side by side
 *   { type: 'quote',   text, by }                    pull quote
 *   { type: 'results', rows: [{ title, text }] }     outcome / impact rows
 */

/* ——— building blocks ——— */

/** Text slot: renders the copy, or a quiet placeholder line while it's empty. */
function Copy({ text, label, as: Tag = 'p', className = '' }) {
  return text ? (
    <Tag className={className}>{text}</Tag>
  ) : (
    <Tag className={`${className} is-empty`}>[ {label} ]</Tag>
  );
}

/** Image slot: an image at a fixed aspect ratio, or an empty frame of that shape. */
function Frame({ src, ratio = '3 / 2', caption, alt = '', fit = 'cover', position, className = '' }) {
  return (
    <figure className={`cx-fig ${className}`} data-cx-reveal>
      <div className={`cx-frame${src ? '' : ' is-empty'}${fit === 'contain' ? ' is-contain' : ''}`} style={{ aspectRatio: ratio }}>
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable="false"
            style={position ? { objectPosition: position } : undefined}
          />
        ) : (
          <span className="cx-frame-label">Image — {ratio.replace(/\s/g, '')}</span>
        )}
      </div>
      {caption ? <figcaption className="cx-cap">{caption}</figcaption> : null}
    </figure>
  );
}

/**
 * Wide photograph with a looping word sequence over it: one word at a time,
 * each fading in, holding, then fully fading out before the next begins.
 * Runs only while the image is on screen.
 */
function WordsFrame({ src, ratio, alt = '', words, caption, className = '' }) {
  const stage = useRef(null);

  useLayoutEffect(() => {
    const el = stage.current;
    const items = el.querySelectorAll('.cx-word');
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(items[0], { autoAlpha: 1 });
        return;
      }
      gsap.set(items, { autoAlpha: 0 });
      const tl = gsap.timeline({ repeat: -1, paused: true });
      // fade 0.35s · hold 1.4s · fade 0.35s · 0.15s of empty frame before the next
      // word (also between the last and first, so the loop keeps the same beat)
      items.forEach((w) => {
        tl.fromTo(
          w,
          { autoAlpha: 0, y: 14, scale: 0.985 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
          '+=0.15'
        ).to(w, { autoAlpha: 0, y: -10, duration: 0.35, ease: 'power2.in' }, '+=1.4');
      });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        end: 'bottom 15%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    }, el);
    return () => ctx.revert();
  }, [words]);

  return (
    <figure className={`cx-fig ${className}`} data-cx-reveal>
      <div className="cx-frame cx-words-frame" style={{ aspectRatio: ratio }} ref={stage}>
        <img src={src} alt={alt} loading="lazy" decoding="async" draggable="false" />
        <div className="cx-words" aria-label={words.join(', ')} role="img">
          {words.map((w) => (
            <span key={w} className="cx-word" aria-hidden="true">
              {w}
            </span>
          ))}
        </div>
      </div>
      {caption ? <figcaption className="cx-cap">{caption}</figcaption> : null}
    </figure>
  );
}

/**
 * Logo sizing: the original logo file shown at three sizes on the page background,
 * smallest to largest. Each item's `w` is its width as a % of the row, proportional
 * to its real size. When scrolled into view the logos pop in left to right
 * (a quick fade + gentle scale-up), each with its label, and then stay.
 */
function SizesPanel({ logo, ratio, items }) {
  const row = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = row.current;
    const ctx = gsap.context(() => {
      const logos = el.querySelectorAll('.cx-size-logo');
      const labels = el.querySelectorAll('.cx-size-label');
      const tl = gsap.timeline({ paused: true });
      logos.forEach((l, i) => {
        tl.fromTo(
          l,
          { autoAlpha: 0, scale: 0.82 },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power3.out' },
          i * 0.18
        ).fromTo(labels[i], { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, i * 0.18 + 0.1);
      });
      ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <figure className="cx-fig cx-block">
      <div
        ref={row}
        className="cx-sizes"
        style={{ aspectRatio: ratio, gridTemplateColumns: `repeat(${items.length}, auto)` }}
      >
        {items.map((it) => (
          <span key={`l-${it.label}`} className="cx-size-logo" style={{ ...logoVars(logo), width: `${it.w}cqw` }}>
            <img src={logo.src} alt={`${logo.alt} logo — ${it.label}, ${it.size}`} loading="lazy" decoding="async" draggable="false" />
          </span>
        ))}
        {items.map((it) => (
          <span key={`t-${it.label}`} className="cx-size-label">
            {it.label} — {it.size}
          </span>
        ))}
      </div>
    </figure>
  );
}

/**
 * Campaign introduction: the campaign artwork on the page background (`clip`
 * keeps only its photographic areas, so its paper background drops away), with
 * the brand logo revealed in the open space and the arch in the artwork traced
 * in light. Plays once when scrolled into view.
 */
function CampaignHero({ src, size, crop, clip, alt = '', logo, logoAt, arch }) {
  // everything is measured in the artwork's own pixels; `crop` is the visible area
  // (the artwork's thin paper border falls outside it), so edges align with the page
  const c = crop || { x: 0, y: 0, w: size.w, h: size.h };
  const pct = (v, total) => `${(v / total) * 100}%`;
  const stage = useRef(null);

  useLayoutEffect(() => {
    const el = stage.current;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      const path = el.querySelector('.cx-camp-arch path');
      const tl = gsap.timeline({ paused: true });
      tl.fromTo('.cx-camp-img', { autoAlpha: 0, scale: 1.02 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0)
        .fromTo(
          '.cx-camp-logo',
          { autoAlpha: 0, y: 12, clipPath: 'inset(0% 100% 0% 0%)' },
          { autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power3.inOut' },
          0.5
        );
      if (path) {
        tl.fromTo(path, { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 0.7).fromTo(
          '.cx-camp-arch',
          { '--glow': 0 },
          { '--glow': 1, duration: 1.2, ease: 'power1.out' },
          2.2
        );
      }
      ScrollTrigger.create({ trigger: el, start: 'top 75%', once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <figure className="cx-block cx-fig cx-camp">
      <div className="cx-camp-stage" ref={stage} style={{ aspectRatio: `${c.w} / ${c.h}` }}>
        <img
          className="cx-camp-img"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable="false"
          style={{ clipPath: clip, width: pct(size.w, c.w), left: pct(-c.x, c.w), top: pct(-c.y, c.h) }}
        />
        {logo ? (
          <span
            className="cx-camp-logo"
            style={{
              ...logoVars(logo),
              left: pct(logoAt.x - c.x, c.w),
              top: pct(logoAt.y - c.y, c.h),
              width: pct(logoAt.w, c.w),
            }}
          >
            <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" draggable="false" />
          </span>
        ) : null}
        {arch ? (
          <svg className="cx-camp-arch" viewBox={`${c.x} ${c.y} ${c.w} ${c.h}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={arch} pathLength="1" />
          </svg>
        ) : null}
      </div>
    </figure>
  );
}

/**
 * Closing statement: the brand logo centred at the top, the copy centred beneath.
 * As it enters view the logo settles in, then the words rise in a soft stagger.
 */
function Statement({ logo, paragraphs }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        '.cx-statement-logo',
        { autoAlpha: 0, y: 16, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' },
        0
      ).fromTo(
        '.cx-statement-word',
        { autoAlpha: 0, y: '0.45em' },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.018 },
        0.45
      );
      ScrollTrigger.create({ trigger: el, start: 'top 75%', once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="cx-block cx-statement" ref={root}>
      {logo ? (
        <span className="cx-statement-logo" style={logoVars(logo)}>
          <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" draggable="false" />
        </span>
      ) : null}
      <div className="cx-statement-text">
        {paragraphs.map((p, i) => (
          <p key={i}>
            {p.split(' ').map((w, j) => (
              <span key={j}>
                {j > 0 ? ' ' : ''}
                <span className="cx-statement-word">{w}</span>
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * User journey: one compact horizontal composition — each stage's visual in a row
 * with small arrows between them, and its heading + description beneath it. The
 * visuals are cut from one composite image (`crop` boxes in its pixels) and keep
 * their original relative scale. Scrolled into view, the stages build up in order —
 * visual pops in, its text follows, the arrow draws to the next — and everything
 * stays visible. On narrow screens the stages stack (arrows point down).
 */
function Journey({ src, size, stages }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      stages.forEach((s, i) => {
        const arrow = el.querySelector(`.cx-jr-arrow[data-i="${i}"]`);
        if (arrow) {
          tl.fromTo(
            arrow,
            { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.out' }
          );
        }
        // the stage's image layers pop in together, then its text follows
        tl.fromTo(
          el.querySelectorAll(`.cx-jr-visual[data-i="${i}"] .cx-jr-layer`),
          { autoAlpha: 0, scale: 0.9 },
          { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out' },
          arrow ? '-=0.1' : 0
        ).fromTo(
          el.querySelector(`.cx-jr-text[data-i="${i}"]`),
          { autoAlpha: 0, x: -16 },
          { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.35'
        );
      });
      ScrollTrigger.create({ trigger: el, start: 'top 70%', once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, [stages]);

  // grid columns: each stage's width in proportion to its crop, a narrow column for each arrow
  const ARROW = 96; // arrow column, in the composite's pixels
  const cols = stages
    .map((s, i) => `${i > 0 ? `minmax(0, ${ARROW}fr) ` : ''}minmax(0, ${s.crop.w}fr)`)
    .join(' ');

  return (
    <div className="cx-block cx-journey" ref={root} style={{ '--jr-cols': cols }}>
      {stages.map((s, i) => (
        <Fragment key={i}>
          {i > 0 ? (
            <svg
              className="cx-jr-arrow"
              data-i={i}
              viewBox="0 0 48 12"
              style={{ gridColumn: 2 * i, gridRow: 1 }}
              aria-hidden="true"
            >
              <path d="M1 6 H46 M40 1 L46 6 L40 11" />
            </svg>
          ) : null}
          <div
            className="cx-jr-visual"
            data-i={i}
            style={{
              gridColumn: 2 * i + 1,
              gridRow: 1,
              aspectRatio: `${s.crop.w} / ${s.crop.h}`,
              '--ar': s.crop.w / s.crop.h,
            }}
          >
            {(s.layers || [null]).map((clip, j) => (
              <span key={j} className="cx-jr-crop" style={logoVars({ size, box: s.crop })}>
                <img
                  className="cx-jr-layer"
                  src={src}
                  alt={j === 0 ? s.alt : ''}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  style={clip ? { clipPath: clip } : undefined}
                />
              </span>
            ))}
          </div>
          <div className="cx-jr-text" data-i={i} style={{ gridColumn: 2 * i + 1, gridRow: 2 }}>
            <h3 className="cx-jr-title">{s.title}</h3>
            <p className="cx-jr-desc">{s.text}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/**
 * Phone showcase: several single-phone images composed into one row. Each phone
 * is cut from its own image along its bezel (`crop`, in that image's pixels, with
 * rounded corners of `radius` px) so no background remains; all are shown at the
 * same height, set on a gentle arc (`offsets`, % of height). They rise in one
 * after another when the row scrolls into view.
 */
function Phones({ items, radius = 118, offsets = [] }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.cx-phone'),
        { autoAlpha: 0, y: 48 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [items]);

  const cols = items.map((it) => `minmax(0, ${it.crop.w / it.crop.h}fr)`).join(' ');

  return (
    <div className="cx-block cx-phones" ref={root} style={{ '--ph-cols': cols }}>
      {items.map((it, i) => (
        <div
          key={i}
          className="cx-phone"
          style={{ aspectRatio: `${it.crop.w} / ${it.crop.h}`, '--dy': `${offsets[i] || 0}%`, '--ar': it.crop.w / it.crop.h }}
        >
          <span
            className="cx-phone-crop"
            style={{
              ...logoVars({ size: it.size, box: it.crop }),
              clipPath: `inset(0 round ${(radius / it.crop.w) * 100}% / ${(radius / it.crop.h) * 100}%)`,
            }}
          >
            <img src={it.src} alt={it.alt} loading="lazy" decoding="async" draggable="false" />
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Campaign concept: a large line (the campaign idea), a short supporting paragraph,
 * then the strategy as one horizontal sequence — stage → stage → … When scrolled
 * into view the sequence builds step by step: each stage drifts in, then the arrow
 * draws towards the next, and so on. Everything stays visible afterwards. On narrow
 * screens the stages stack and the arrows point down.
 */
function Concept({ title, text, steps, bg }) {
  const seq = useRef(null);
  const panel = useRef(null);

  // optional background visual: covers the whole panel and drifts slowly
  // against the scroll (subtle parallax)
  useLayoutEffect(() => {
    if (!bg || prefersReducedMotion()) return;
    const el = panel.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cx-concept-bg',
        { yPercent: -7 },
        { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
      );
    }, el);
    return () => ctx.revert();
  }, [bg]);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = seq.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      el.querySelectorAll('.cx-seq-step, .cx-seq-arrow').forEach((node) => {
        if (node.classList.contains('cx-seq-arrow')) {
          tl.fromTo(
            node,
            { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.inOut' },
            '-=0.15'
          );
        } else {
          tl.fromTo(
            node,
            { autoAlpha: 0, x: -18 },
            { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power3.out' },
            tl.duration() ? '-=0.1' : 0
          );
        }
      });
      ScrollTrigger.create({ trigger: el, start: 'top 82%', once: true, onEnter: () => tl.play() });
    }, el);
    return () => ctx.revert();
  }, [steps]);

  return (
    <div className={`cx-block cx-concept${bg ? ' has-bg' : ''}`} ref={panel}>
      {bg ? (
        <div className="cx-concept-bg" aria-hidden="true">
          <img src={bg} alt="" loading="lazy" decoding="async" draggable="false" />
        </div>
      ) : null}
      <h3 className="cx-concept-title" data-cx-fade>
        {title}
      </h3>
      {text ? (
        <p className="cx-concept-text" data-cx-fade>
          {text}
        </p>
      ) : null}
      <ol className="cx-seq" ref={seq} aria-label={steps.join(', then ')}>
        {steps.map((s, i) => (
          <Fragment key={s}>
            {i > 0 ? (
              <li className="cx-seq-arrow" aria-hidden="true">
                <svg viewBox="0 0 64 12" preserveAspectRatio="none">
                  <path d="M0 6 H62 M56 1 L62 6 L56 11" />
                </svg>
              </li>
            ) : null}
            <li className="cx-seq-step">{s}</li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

/**
 * Character: a single illustration shown at its own proportions (transparent PNG,
 * no frame, no crop) with the description beneath. Motion, all driven by GSAP on
 * separate nested layers so no transform overrides another:
 *   .cx-char-reveal — entrance: fades in, rises and scales 0.92 → 1 in view
 *   .cx-char-float  — gentle continuous float, starting once the entrance is done
 *   .cx-char-tilt   — on mouse hover: scales up to 1.03 and leans towards the pointer
 */
function Character({ src, alt = '', w, h, text }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const stage = el.querySelector('.cx-char-stage');
    const reveal = el.querySelector('.cx-char-reveal');
    const float = el.querySelector('.cx-char-float');
    const tilt = el.querySelector('.cx-char-tilt');
    let cleanupPointer = () => {};

    const ctx = gsap.context(() => {
      // drifts up and down slowly, forever; begins after the entrance settles
      const drift = gsap.to(float, { y: -14, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });

      gsap.fromTo(
        reveal,
        { autoAlpha: 0, y: 40, scale: 0.92 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onComplete: () => drift.play(),
        }
      );

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const sc = gsap.quickTo(tilt, 'scale', { duration: 0.8, ease: 'power3.out' });
        const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' });
        const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' });
        const onEnter = () => sc(1.03);
        const onMove = (e) => {
          const r = stage.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 … 0.5
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * 5);
          rx(-py * 3);
        };
        const onLeave = () => {
          sc(1);
          rx(0);
          ry(0);
        };
        stage.addEventListener('pointerenter', onEnter);
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);
        cleanupPointer = () => {
          stage.removeEventListener('pointerenter', onEnter);
          stage.removeEventListener('pointermove', onMove);
          stage.removeEventListener('pointerleave', onLeave);
        };
      }
    }, el);
    return () => {
      cleanupPointer();
      ctx.revert();
    };
  }, []);

  return (
    <figure className="cx-block cx-char" ref={root}>
      <div className="cx-char-stage">
        <div className="cx-char-reveal">
          <div className="cx-char-float">
            <div className="cx-char-tilt">
              <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" draggable="false" />
            </div>
          </div>
        </div>
      </div>
      {text ? (
        <figcaption className="cx-desc cx-char-text" data-cx-fade>
          {text}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Block({ b }) {
  switch (b.type) {
    case 'words':
      return <WordsFrame {...b} className="cx-block" />;
    case 'lead':
      return (
        <div className="cx-block cx-lead-block" data-cx-fade>
          <Copy
            className={`cx-lead${b.size === 'large' ? ' is-large' : ''}${b.balance ? ' is-balanced' : ''}`}
            text={b.text}
            label={b.label || 'Text'}
          />
        </div>
      );
    case 'subhead':
      return (
        <h3 className="cx-block cx-subhead cx-h2" data-cx-fade>
          {b.no ? <span className="cx-subhead-no">{b.no}</span> : null}
          {b.text}
        </h3>
      );
    case 'observations':
      // research findings: photographs in one shared frame shape, two per row, each
      // with a small label and its finding set bold beneath
      return (
        <div className="cx-block cx-obs">
          {b.items.map((it, i) => (
            <article key={i} className="cx-obs-item">
              <Frame src={it.src} ratio={b.ratio} alt={it.alt} position={it.position} />
              <div className="cx-obs-text" data-cx-fade>
                <span className="cx-obs-label">{it.label}</span>
                <p className="cx-obs-statement">{it.text}</p>
              </div>
            </article>
          ))}
        </div>
      );
    case 'features':
      // product features: one compact 2 × 2 image grid in the centre, the four
      // feature names outside it (items in order: top-left, top-right, bottom-left,
      // bottom-right), each joined to the grid by a thin horizontal line
      return (
        <div className="cx-block cx-feats">
          <div className="cx-feats-grid">
            {b.items.map((it, i) => (
              <Frame key={i} src={it.src} ratio={b.ratio} alt={it.alt} position={it.position} />
            ))}
          </div>
          {b.items.map((it, i) => (
            <div
              key={i}
              className={`cx-feat-label ${i % 2 ? 'is-r' : 'is-l'} ${i < 2 ? 'is-top' : 'is-bottom'}`}
              data-cx-fade
            >
              <span className="cx-feat-line" aria-hidden="true" />
              <h3 className="cx-feat-title">{it.title}</h3>
            </div>
          ))}
        </div>
      );
    case 'centered':
      // a statement centred in the content column, at a balanced reading width
      return (
        <p className={`cx-block cx-centered${b.wide ? ' is-wide' : ''}`} data-cx-fade>
          {b.text}
        </p>
      );
    case 'note':
      // short explanation under a visual
      return (
        <p className="cx-block cx-note cx-desc" data-cx-fade>
          {b.text}
        </p>
      );
    case 'swatches':
      // logo colour variations, two per row: each tile is the brand colour with the
      // full-resolution logo file drawn on it (its transparency as a mask) in the
      // logo colour — pin-sharp at any size, never an enlarged small bitmap
      return (
        <div className="cx-block cx-grid">
          {b.items.map((it, i) => (
            <figure key={i} className="cx-fig" data-cx-reveal>
              <div className="cx-frame cx-swatch" role="img" aria-label={it.alt} style={{ aspectRatio: '1 / 1', background: it.bg }}>
                <span className="cx-swatch-logo" style={{ ...logoVars(b.logo), width: `${b.width}%`, top: `${b.y}%` }}>
                  <span
                    className="cx-swatch-ink"
                    style={{
                      aspectRatio: `${b.logo.size.w} / ${b.logo.size.h}`,
                      background: it.fg,
                      WebkitMaskImage: `url("${b.logo.src}")`,
                      maskImage: `url("${b.logo.src}")`,
                    }}
                  />
                </span>
              </div>
            </figure>
          ))}
        </div>
      );
    case 'split':
      // image in the left half, explanation in the right half (aligned to the image's foot);
      // `wide`: the image takes the larger share (3 : 2), up to `image.maxWidth` px
      return (
        <div
          className={`cx-block cx-split${b.wide ? ' is-wide' : ''}`}
          style={b.image.maxWidth ? { '--split-img-max': `${b.image.maxWidth}px` } : undefined}
        >
          <Frame {...b.image} />
          <p className="cx-desc cx-split-text" data-cx-fade>
            {b.text}
          </p>
        </div>
      );
    case 'grid':
      // equal tiles, two per row
      return (
        <div className="cx-block cx-grid">
          {b.images.map((im, i) => (
            <Frame key={i} {...im} />
          ))}
        </div>
      );
    case 'sizes':
      return <SizesPanel {...b} />;
    case 'campaign-hero':
      return <CampaignHero {...b} />;
    case 'statement':
      return <Statement {...b} />;
    case 'journey':
      return <Journey {...b} />;
    case 'concept':
      return <Concept {...b} />;
    case 'phones':
      return <Phones {...b} />;
    case 'character':
      return <Character {...b} />;
    case 'spreads':
      // book spreads: each pair of pages sits edge to edge (no gap, nothing cropped),
      // the spreads follow one another with a clear vertical pause
      return (
        <div className="cx-block cx-spreads">
          {b.spreads.map((pair, i) => (
            <figure key={i} className="cx-spread" data-cx-reveal>
              {pair.map((pg, j) => (
                <img
                  key={j}
                  src={pg.src}
                  alt={pg.alt}
                  width={pg.w}
                  height={pg.h}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              ))}
            </figure>
          ))}
        </div>
      );
    case 'row': {
      // images side by side at their exact proportions (nothing cropped). By default
      // each column's width follows its image's ratio, so all heights match; `cols`
      // overrides the widths for a deliberate size hierarchy, `align` sets the line.
      const cols = b.cols || b.images.map((im) => `minmax(0, ${im.w / im.h}fr)`);
      return (
        <div className="cx-block cx-row" style={{ gridTemplateColumns: cols.join(' '), alignItems: b.align || 'start' }}>
          {b.images.map((im, i) => (
            <Frame key={i} src={im.src} ratio={`${im.w} / ${im.h}`} alt={im.alt} />
          ))}
        </div>
      );
    }
    case 'mosaic':
      // editorial arrangement: one large image (2/3) beside two stacked smaller ones (1/3)
      return (
        <div className="cx-block cx-mosaic">
          <Frame {...b.big} className="cx-mosaic-big" />
          {b.small.map((im, i) => (
            <Frame key={i} {...im} />
          ))}
        </div>
      );
    case 'image':
      return <Frame {...b} className="cx-block" />;
    case 'pair':
      // optional `caption`: one shared caption under both images
      return b.caption ? (
        <div className="cx-block">
          <div className="cx-pair">
            {b.images.map((im, i) => (
              <Frame key={i} {...im} />
            ))}
          </div>
          <p className={`cx-cap cx-pair-cap${b.captionAlign === 'right' ? ' is-right' : ''}`} data-cx-fade>
            {b.caption}
          </p>
        </div>
      ) : (
        <div className="cx-block cx-pair">
          {b.images.map((im, i) => (
            <Frame key={i} {...im} />
          ))}
        </div>
      );
    case 'quote':
      return (
        <blockquote className="cx-block cx-quote" data-cx-fade>
          <Copy className="cx-lead" text={b.text} label="Pull quote" />
          <Copy as="cite" className="cx-quote-by" text={b.by} label="Attribution" />
        </blockquote>
      );
    case 'results':
      return (
        <ul className={`cx-block cx-results${b.strong ? ' is-strong' : ''}`}>
          {b.rows.map((r, i) => (
            <li key={i} data-cx-fade>
              <Copy as="h3" className="cx-result-title" text={r.title} label={`Result ${String(i + 1).padStart(2, '0')}`} />
              <Copy className="cx-desc" text={r.text} label="Impact / detail" />
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

function Section({ s }) {
  const tight = s.blocks[0]?.type === 'results';
  return (
    <section id={`cx-${s.id}`} className={`cx-sec${s.compactAfter ? ' is-compact-after' : ''}`}>
      {s.layout === 'bare' ? null : s.layout === 'lead' ? (
        // brief-style opening: heading, then the large paragraph
        <h2 className="cx-h2 cx-lead-head" data-cx-fade>{s.heading}</h2>
      ) : (
        <div className={`cx-head${tight ? ' is-tight' : ''}`} data-cx-fade>
          <h2 className="cx-h2">
            {s.heading}
            {s.headingMark ? (
              // a short mark set inside a thin circular outline after the heading (e.g. "?")
              <span className="cx-h2-mark">{s.headingMark}</span>
            ) : null}
          </h2>
          {s.noText ? null : <Copy
            className={`${s.textStyle === 'lead' ? 'cx-head-lead' : 'cx-desc'}${s.textAlign === 'right' ? ' is-right' : ''}`}
            text={s.text}
            label={s.textLabel || 'Section text'}
          />}
        </div>
      )}
      {s.blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </section>
  );
}

/* ——— page ——— */

export default function CaseStudy({ data, prev, next }) {
  const root = useRef(null);
  const introDone = useIntroDone();
  const [active, setActive] = useState(0);
  const { sections } = data;

  // scroll: reveals + active index
  useLayoutEffect(() => {
    resetScroll();
    setTheme('dark', true);
    const ctx = gsap.context(() => {
      // highlight the section crossing the middle of the screen
      sections.forEach((s, i) => {
        ScrollTrigger.create({
          trigger: `#cx-${s.id}`,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      if (prefersReducedMotion()) return;

      // images: a soft lift and fade as they enter
      gsap.utils.toArray('.cx-body [data-cx-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 48 },
          { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }
        );
      });
      // text: fade with only a hint of movement
      gsap.utils.toArray('.cx-body [data-cx-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }
        );
      });
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [sections]);

  // opening: title rises in, project info follows, the image fades up beneath.
  // On a direct visit it waits for the site's entrance animation to hand over.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, delay: 0.35 });
      tl.fromTo('.cx-back', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0)
        .fromTo('.cx-title-inner', { yPercent: 24, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.5, ease: 'expo.out' }, 0.1)
        .fromTo('.cx-summary', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out' }, 0.45)
        .fromTo('.cx-info > div', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.07 }, 0.6)
        .fromTo(
          '.cx-hero-frame',
          { autoAlpha: 0, y: 40, clipPath: 'inset(6% 0% 0% 0%)' },
          { autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.out' },
          0.5
        )
        .fromTo('.cx-hero-frame img', { scale: 1.06 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0.5);
      if (introDone) tl.play();
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  // optional page-specific header arrangement (name top-right, no clock),
  // applied only while this page is mounted
  useLayoutEffect(() => {
    if (!data.navAlt) return;
    document.documentElement.classList.add('cx-nav-alt');
    return () => document.documentElement.classList.remove('cx-nav-alt');
  }, [data.navAlt]);

  const goTo = (i) => {
    setActive(i);
    scrollToTarget(`#cx-${sections[i].id}`, { offset: -96 });
  };

  // keep the accent dot attached to the last word when long titles wrap
  const words = data.title.split(' ');
  const last = words.pop();
  const logo = data.logo;

  return (
    <article
      ref={root}
      className={`cx${data.capsHeadings ? ' is-caps' : ''}`}
      style={{ '--cx-accent': data.accent, ...(data.background ? { '--cx-bg': data.background } : null) }}
    >
      {/* ——— OPENING */}
      <header className={`cx-hero${data.heroLayout === 'split' ? ' is-split' : ''}`}>
        {data.backArrowOnly ? (
          <TLink to="/#work" label="Work" className="cx-back is-arrow" aria-label="Back to projects">
            <span aria-hidden="true">←</span>
          </TLink>
        ) : (
          <TLink to="/#work" label="Work" className="cx-back">
            <span aria-hidden="true">←</span> Back to projects
          </TLink>
        )}

        <div className={`cx-hero-intro${data.introRefHeight ? ' is-ref-height' : ''}`}>
        {data.titleLogo ? (
          // title lockup: a brand-mark image (trimmed to its own bounds, `clip` drops any
          // field around it) followed by words set in the site typeface
          <h1 className="cx-title cx-title--logo">
            <span className="cx-title-inner cx-lockup">
              <span
                className="cx-lockup-mark"
                style={{ ...logoVars(data.titleLogo), clipPath: data.titleLogo.clip }}
              >
                <img src={data.titleLogo.src} alt={data.titleLogo.alt} loading="eager" decoding="async" draggable="false" />
              </span>
              {data.titleLogo.text ? <span className="cx-lockup-text">{data.titleLogo.text}</span> : null}
            </span>
          </h1>
        ) : logo ? (
          // brand logo in place of the text title. The box frames the artwork's own
          // bounds inside the file (transparent margin trimmed), never the artwork itself.
          <h1 className="cx-title cx-title--logo">
            <span className="cx-title-inner cx-logo" style={logoVars(logo)}>
              <img src={logo.src} alt={logo.alt} loading="eager" decoding="async" draggable="false" />
            </span>
          </h1>
        ) : (
          <h1 className="cx-title" style={data.titleSize ? { fontSize: data.titleSize } : undefined}>
            <span className="cx-title-inner">
              {words.length ? `${words.join(' ')} ` : ''}
              <span className="cx-nowrap">
                {last}
                <span className="cx-dot" aria-hidden="true" />
              </span>
            </span>
          </h1>
        )}
        <Copy
          className={`cx-summary${data.summarySmall ? ' is-small' : ''}`}
          text={data.summary}
          label="One-line project summary"
        />
        </div>

        <dl className={`cx-info${data.infoWrap ? ' is-wrap' : ''}`}>
          {data.info.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={value ? '' : 'is-empty'}>{value || '—'}</dd>
            </div>
          ))}
        </dl>

        <div className={`cx-hero-frame${data.hero.src ? '' : ' is-empty'}`} style={{ aspectRatio: data.hero.ratio }}>
          {data.hero.src ? (
            <img src={data.hero.src} alt={data.hero.alt || data.title} loading="eager" decoding="async" draggable="false" />
          ) : (
            <span className="cx-frame-label">Hero image — {data.hero.ratio.replace(/\s/g, '')}</span>
          )}
        </div>
      </header>

      {/* ——— INDEX + SECTIONS */}
      <div className="cx-body">
        <aside className="cx-side">
          <nav className="cx-index" aria-label="Case study sections">
            <ol>
              {sections.map((s, i) => (
                <li key={s.id} className={active === i ? 'is-active' : ''}>
                  <a
                    href={`#cx-${s.id}`}
                    aria-current={active === i ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(i);
                    }}
                  >
                    <span className="cx-index-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="cx-index-label">{s.nav}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="cx-main">
          {sections.map((s) => (
            <Section key={s.id} s={s} />
          ))}
        </div>
      </div>

      {/* ——— RETURN / NEXT */}
      <footer className="cx-foot">
        {/* previous (left) / next (right) — labels only, no project names */}
        {prev ? (
          <TLink to={`/work/${prev.slug}`} label={prev.title} className="cx-foot-link" aria-label={`Previous project: ${prev.title}`}>
            <span aria-hidden="true">←</span> Previous Project
          </TLink>
        ) : null}
        {next ? (
          <TLink to={`/work/${next.slug}`} label={next.title} className="cx-foot-link cx-foot-next" aria-label={`Next project: ${next.title}`}>
            Next Project <span aria-hidden="true">→</span>
          </TLink>
        ) : null}
      </footer>
    </article>
  );
}
