import { useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { initScrollFX } from '../lib/scrollfx.js';
import { resetScroll } from '../lib/lenis.js';
import { setTheme } from '../lib/theme.js';
import { prefersReducedMotion } from '../lib/env.js';
import { useMouseParallax } from '../hooks/useMouseParallax.js';
import { useIntroDone } from '../components/Intro.jsx';
import { TLink } from '../components/Transition.jsx';
import { Chars, Lines, Words } from '../components/Text.jsx';
import Img from '../components/Img.jsx';
import { getNeighbours, getProject, PROJECTS } from '../data/projects.js';
import NotFound from './NotFound.jsx';

const STEPS = [
  ['Discover', 'Field research, references and conversations to find the real question.'],
  ['Define', 'Framing insights into a clear concept, principles and a creative direction.'],
  ['Design', 'Iterating on form, type, colour and motion — testing at every scale.'],
  ['Deliver', 'Building the system, documenting it and crafting the final applications.'],
];

/** Readable label colour for a swatch (relative luminance). */
function ink(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.55 ? '#101010' : '#F4F3EF';
}

function CaseStudy({ p }) {
  const root = useRef(null);
  const introDone = useIntroDone();
  const { prev, next } = getNeighbours(p.slug);
  const g = p.gallery;
  const index = PROJECTS.indexOf(p) + 1;
  useMouseParallax(root, { strength: 28 });

  // scroll choreography
  useLayoutEffect(() => {
    resetScroll();
    setTheme('dark', true);
    const ctx = gsap.context(() => {
      initScrollFX(root.current);
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          '.cs-full-frame',
          { clipPath: 'inset(10% 14% 10% 14%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: '.cs-full', start: 'top bottom', end: 'center center', scrub: true },
          }
        );
        gsap.to('.cs-hero-media', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: '.cs-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  // hero entrance — waits for the loader on a direct visit
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, delay: 0.55, defaults: { ease: 'expo.out' } });
      tl.from('.cs-hero-media img', { scale: 1.35, duration: 2.4 })
        .from('.cs-hero-title .char', { yPercent: 115, duration: 1.4, stagger: 0.03 }, 0.2)
        .from('.cs-hero-fade', { autoAlpha: 0, y: 20, duration: 1.1, stagger: 0.08 }, 0.6);
      if (introDone) tl.play();
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <article ref={root} className="cs" style={{ '--accent': p.palette[0].hex }}>
      {/* ——— HERO */}
      <header className="cs-hero" data-theme="dark">
        <div className="cs-hero-media">
          <Img src={p.cover} w={2200} sizes="100vw" eager alt={p.title} />
        </div>
        <div className="cs-hero-shade" />
        <div className="cs-hero-top mono cs-hero-fade">
          <span>({p.no}) / 0{PROJECTS.length}</span>
          <span>Case study</span>
          <TLink to="/#work" label="Work" className="cs-back" data-cursor="open" data-cursor-text="Back">
            ← Back to work
          </TLink>
        </div>
        <div className="cs-hero-bottom">
          <div className="cs-hero-meta mono cs-hero-fade">
            <span>{p.category}</span>
            <span>{p.year}</span>
          </div>
          <h1 className="cs-hero-title">
            {p.title.split(' ').map((w, i) => (
              <Chars key={i} text={w} className="cs-word" />
            ))}
          </h1>
        </div>
      </header>

      {/* ——— INTRO */}
      <section className="cs-intro cs-pad" data-theme="light">
        <div className="cs-label mono">(A) — The brief</div>
        <div className="cs-intro-grid">
          <Words className="cs-intro-text" text={p.intro} />
          <dl className="cs-meta mono" data-stagger>
            <div><dt>Project</dt><dd>{p.full}</dd></div>
            <div><dt>Discipline</dt><dd>{p.category}</dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            <div><dt>Duration</dt><dd>{p.duration}</dd></div>
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Tools</dt><dd>{p.tools.join(', ')}</dd></div>
          </dl>
        </div>
      </section>

      {/* ——— OVERVIEW */}
      <section className="cs-overview cs-pad" data-theme="light">
        <div className="cs-sec-head">
          <span className="mono">(01)</span>
          <Lines className="cs-h2" lines={['Overview']} />
        </div>
        <div className="cs-cols">
          {p.overview.map((t, i) => (
            <p key={i} data-fade data-delay={i * 0.1}>{t}</p>
          ))}
        </div>
        <figure className="cs-wide">
          <div className="cs-wide-img" data-mask="up">
            <Img src={g[0]} w={2000} sizes="90vw" alt="" />
          </div>
          <figcaption className="mono">
            <span>Fig. 01</span>
            <span>Context — placeholder photograph</span>
          </figcaption>
        </figure>
      </section>

      {/* ——— RESEARCH */}
      <section className="cs-research cs-pad" data-theme="dark">
        <div className="cs-sec-head">
          <span className="mono">(02)</span>
          <Lines className="cs-h2" lines={['Research &', <em className="serif">exploration</em>]} />
        </div>
        <div className="cs-research-grid">
          <div className="cs-research-copy">
            <p className="cs-lead" data-fade>{p.research.text}</p>
            <ul className="cs-points mono" data-stagger>
              {p.research.points.map((pt, i) => (
                <li key={pt}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="cs-collage">
            <div className="cc cc-1" data-speed="0.15" data-depth="0.3">
              <div data-mask="up"><Img src={g[1]} w={1000} sizes="30vw" alt="" /></div>
            </div>
            <div className="cc cc-2" data-speed="-0.35" data-depth="0.8">
              <div data-mask="left"><Img src={g[2]} w={700} sizes="20vw" alt="" /></div>
            </div>
            <div className="cc cc-3" data-speed="0.55" data-depth="1.2">
              <div data-mask="down"><Img src={g[3]} w={600} sizes="14vw" alt="" /></div>
            </div>
            <span className="cc-note mono" data-depth="1.5">[ Moodboard — 03 frames ]</span>
          </div>
        </div>
      </section>

      {/* ——— PROCESS / VISUAL SYSTEM */}
      <section className="cs-process cs-pad" data-theme="light">
        <div className="cs-sec-head">
          <span className="mono">(03)</span>
          <Lines className="cs-h2" lines={['Visual system', <em className="serif">& process</em>]} />
        </div>
        <p className="cs-lead cs-process-text" data-fade>{p.process}</p>

        <div className="cs-system">
          <div className="cs-palette" data-stagger>
            {p.palette.map((c) => (
              <div key={c.hex} className="cs-swatch" style={{ background: c.hex, color: ink(c.hex) }}>
                <span className="mono">{c.name}</span>
                <span className="mono">{c.hex}</span>
              </div>
            ))}
          </div>
          <div className="cs-type" data-fade>
            <span className="mono cs-type-k">Typeface</span>
            <span className={`cs-type-aa${/serif/i.test(p.typeface.name) ? ' is-serif' : /mono/i.test(p.typeface.name) ? ' is-mono' : ''}`}>Aa</span>
            <span className="cs-type-name">{p.typeface.name}</span>
            <span className="mono cs-type-note">{p.typeface.note}</span>
            <span className="mono cs-type-set">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 — &amp;@?!</span>
          </div>
        </div>

        <ol className="cs-steps" data-stagger>
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="mono">0{i + 1}</span>
              <strong>{t}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ——— FULL BLEED */}
      <section className="cs-full" data-theme="light">
        <div className="cs-full-frame">
          <Img src={g[4]} w={2400} sizes="100vw" alt="" />
          <span className="cs-full-cap mono">Fig. 04 — System in context</span>
        </div>
      </section>

      {/* ——— MOCKUPS */}
      <section className="cs-mockups cs-pad" data-theme="light">
        <div className="cs-sec-head">
          <span className="mono">(04)</span>
          <Lines className="cs-h2" lines={['Mockups', <em className="serif">& applications</em>]} />
        </div>
        <div className="cs-mock-grid">
          <div className="cs-browser" data-fade>
            <div className="glass-chrome">
              <i /><i /><i />
              <span className="mono">{p.slug}.mihikavanage.studio</span>
            </div>
            <div className="cs-browser-view">
              <Img src={g[5]} w={1400} sizes="55vw" alt="" />
              <div className="cs-browser-ui">
                <span className="mono">({p.no})</span>
                <strong>{p.title}</strong>
                <span className="mono">{p.tags.join(' / ')}</span>
              </div>
            </div>
          </div>
          <div className="cs-mock-tall" data-speed="0.3">
            <div data-mask="up"><Img src={g[6]} w={900} sizes="28vw" alt="" /></div>
            <span className="mono">Fig. 05 — Application</span>
          </div>
          <div className="cs-mock-small" data-speed="-0.4" data-depth="0.9">
            <Img src={p.thumbs[1]} w={600} sizes="16vw" alt="" />
          </div>
        </div>
      </section>

      {/* ——— OUTCOME */}
      <section className="cs-outcome cs-pad" data-theme="dark">
        <div className="cs-sec-head">
          <span className="mono">(05)</span>
          <Lines className="cs-h2" lines={['Final', <em className="serif">outcome</em>]} />
        </div>
        <div className="cs-outcome-grid">
          <p className="cs-lead" data-fade>{p.outcome}</p>
          <div className="cs-results" data-stagger>
            {p.results.map(([n, l]) => (
              <div key={l}>
                <strong>{n}</strong>
                <span className="mono">{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cs-outcome-img" data-zoom>
          <Img src={p.thumbs[0]} w={2000} sizes="90vw" alt="" />
        </div>
      </section>

      {/* ——— NEXT / PREV */}
      <nav className="cs-next" data-theme="light" aria-label="More projects">
        <div className="cs-next-row mono">
          <TLink to={`/work/${prev.slug}`} label={prev.title} className="cs-prev">
            ← Previous — {prev.title}
          </TLink>
          <TLink to="/#work" label="Work" className="cs-btn">
            All work ( {String(index).padStart(2, '0')} / 0{PROJECTS.length} )
          </TLink>
        </div>
        <TLink to={`/work/${next.slug}`} label={next.title} className="cs-next-big" data-cursor="view" data-cursor-text="Next">
          <span className="mono">Next project — ({next.no})</span>
          <span className="cs-next-title">{next.title}</span>
          <span className="mono cs-next-cat">{next.category}</span>
          <span className="cs-next-img">
            <Img src={next.cover} w={800} sizes="24vw" alt="" />
          </span>
        </TLink>
      </nav>
    </article>
  );
}

export default function Project() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) return <NotFound />;
  return <CaseStudy key={slug} p={p} />;
}
