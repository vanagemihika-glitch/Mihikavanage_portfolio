import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap.js';
import { isFinePointer, prefersReducedMotion } from '../lib/env.js';
import { useMouseParallax } from '../hooks/useMouseParallax.js';
import { useIntroDone } from '../components/Intro.jsx';
import { Chars } from '../components/Text.jsx';
import Img from '../components/Img.jsx';
import { IMG } from '../data/images.js';
import { HERO_IMG } from '../data/heroImages.js';
import { SITE } from '../data/site.js';

/**
 * Floating image cloud. x / y in % of the hero, w in vw (desktop).
 * d = parallax depth, blur = soft-focus background layer, m = keep on mobile.
 */
const FLOATS = [
  { src: HERO_IMG.poster, x: 43, y: 3, w: 8, d: 1.7, blur: 6 },
  { src: HERO_IMG.toteBag, x: 8, y: 34, w: 6.2, d: 0.9, label: 'Identity — 01', r: -3, m: 1 },
  { src: HERO_IMG.mobileUiMockups, x: 14, y: 50, w: 12, d: 1.5, blur: 7 },
  { src: HERO_IMG.concertBands, x: 25, y: 26, w: 4.4, d: 0.6, label: 'Art direction', r: 2 },
  { src: HERO_IMG.hampi, x: 3.5, y: 57, w: 5, d: 0.75, label: 'Hampi', m: 1 },
  { src: HERO_IMG.inmall, x: 25, y: 60, w: 7.2, d: 0.45, label: 'Motion — loop 12', r: -2, m: 1 },
  { src: HERO_IMG.lapataLadies, x: 36, y: 13, w: 4, d: 1.2, blur: 2.5, label: 'Editorial' },
  { src: HERO_IMG.laptopUi, x: 66, y: 20, w: 5.4, d: 0.8, label: 'Architecture / 07', r: 3, m: 1 },
  { src: HERO_IMG.ikeaPlace, x: 70, y: 32, w: 13, d: 1.6, blur: 9 },
  { src: HERO_IMG.bravia, x: 88, y: 30, w: 4.8, d: 0.95, label: 'Campaign', r: -2, m: 1 },
  { src: HERO_IMG.sonyCampaign, x: 77, y: 45, w: 5.2, d: 0.55, label: 'Sony Aerolife', r: 2 },
  { src: HERO_IMG.illustrations, x: 86, y: 56, w: 6.4, d: 1.1, label: '3D study' },
  { src: HERO_IMG.gpp, x: 70, y: 62, w: 4.8, d: 0.7, label: 'Games People Play', r: -3, m: 1 },
  { src: IMG.portraitHat, x: 57, y: 37, w: 3.6, d: 1.3, blur: 1.5, label: 'Portrait study' },
  { src: HERO_IMG.ikeaSmartAisle, x: 34, y: 62, w: 4.2, d: 0.5, label: 'IKEA Smart Aisle', r: 2 },
  { src: HERO_IMG.uiBoxes, x: 95, y: 45, w: 3.4, d: 1.4, blur: 3 },
];

// true once the entrance has played in this page load (navigating back to Home
// must not replay it; a refresh resets this module and plays it again)
let heroEntered = false;

export default function Hero() {
  const root = useRef(null);
  const portrait = useRef(null);
  const nameRef = useRef(null);
  const introDone = useIntroDone();

  useMouseParallax(root, { strength: 46 });

  // —— Fit the name to the full width of the viewport (desktop: one line)
  useLayoutEffect(() => {
    const el = nameRef.current;
    const fit = () => {
      el.style.fontSize = '';
      if (window.innerWidth < 768) return; // CSS handles the stacked mobile layout
      const cs = getComputedStyle(el.parentElement);
      const avail = el.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const base = parseFloat(getComputedStyle(el).fontSize);
      // measure the natural (unjustified) width of the name
      el.style.width = 'max-content';
      el.style.justifyContent = 'flex-start';
      const natural = el.offsetWidth;
      el.style.width = '';
      el.style.justifyContent = '';
      // fill the width, then step down slightly so no glyph touches the edges
      el.style.fontSize = `${((base * avail * 0.995) / natural) * 0.965 - 8}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // —— Entrance: the arrival half of the zoom-parallax opening (see Entrance.jsx).
  // The floating images spread out from the centre at depth-dependent speeds,
  // and the name arrives oversized, cropped and blurred, settling sharp into place.
  // Plays only the first time the hero is shown in this page load.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const vw = window.innerWidth / 100;
      const vh = window.innerHeight / 100;
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '.hero-name-wrap',
        { autoAlpha: 0, scale: 2.6, yPercent: 32, filter: 'blur(14px)', transformOrigin: '50% 100%' },
        { autoAlpha: 1, scale: 1, yPercent: 0, filter: 'blur(0px)', duration: 2, clearProps: 'filter,opacity,visibility' },
        0.15
      );
      gsap.utils.toArray('.fl').forEach((el) => {
        const d = parseFloat(el.dataset.depth);
        const x = parseFloat(el.dataset.x);
        const y = parseFloat(el.style.top);
        tl.from(
          el.querySelector('.fl-in'),
          {
            x: (50 - x) * vw * 0.55,
            y: (45 - y) * vh * 0.55,
            scale: 0.2,
            autoAlpha: 0,
            duration: 1.3 + d * 0.5, // nearer layers travel further and settle later
            clearProps: 'transform,opacity,visibility',
          },
          0.05 + (1.7 - d) * 0.08
        );
      });
      tl.from('.hero-portrait-inner', { clipPath: 'inset(50% 50% 50% 50%)', duration: 1.8, ease: 'expo.inOut' }, 0.2)
        .from('.hero-portrait-inner img', { scale: 1.5, duration: 2.4 }, 0.3)
        .from(['.hero-glass', '.hero-orb'], { autoAlpha: 0, scale: 0.7, duration: 1.6, stagger: 0.1 }, 0.8)
        .from('.hero-statement .line-inner', { yPercent: 115, duration: 1.3, stagger: 0.08 }, 0.9)
        .from('.hero-fade', { autoAlpha: 0, y: 16, duration: 1.2, stagger: 0.06 }, 1.1)
        .from('.hero-grid span', { scaleY: 0, transformOrigin: 'top', duration: 1.6, stagger: 0.04, ease: 'expo.inOut' }, 0);

      if (!introDone) return; // held in its starting state behind the opening layers
      if (heroEntered || prefersReducedMotion()) {
        tl.progress(1); // already seen once: show the hero as is
      } else {
        tl.eventCallback('onComplete', () => (heroEntered = true));
        tl.play();
      }
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  // —— Ambient life + scroll-out choreography
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // slow, independent drift for every floating element
      gsap.utils.toArray('.fl-float').forEach((el) => {
        gsap.to(el, {
          x: gsap.utils.random(-14, 14),
          y: gsap.utils.random(-18, 18),
          rotation: gsap.utils.random(-3.5, 3.5),
          duration: gsap.utils.random(5, 9),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: gsap.utils.random(0, 2),
        });
      });
      gsap.to('.hero-portrait-float', { y: -12, rotation: 0.6, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to('.hero-orb-float', { y: 22, x: -10, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to('.hero-glass-float', { y: -14, rotation: -1.2, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      // scroll-out: the cloud disperses outward, name sinks, portrait recedes
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
      const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: 'none' } });
      gsap.utils.toArray('.fl').forEach((el) => {
        const x = parseFloat(el.dataset.x) - 50;
        const d = parseFloat(el.dataset.depth);
        tl.fromTo(el, { '--sx': '0px', '--sy': '0px' }, { '--sx': `${x * 7 * d}px`, '--sy': `${-260 * d}px` }, 0);
      });
      const vh = window.innerHeight / 100;
      tl.to('.hero-portrait-inner', { scale: 0.82, filter: 'blur(6px)', autoAlpha: 0.4 }, 0)
        .fromTo('.hero-name-wrap', { '--sy': '0px' }, { '--sy': `${18 * vh}px` }, 0)
        .fromTo('.hero-top', { '--sy': '0px' }, { autoAlpha: 0, '--sy': `${-8 * vh}px` }, 0)
        .fromTo(['.hero-glass', '.hero-orb'], { '--sy': '0px' }, { '--sy': `${-30 * vh}px` }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  // —— Focus lens: sharp image revealed through a glass circle at the cursor
  useEffect(() => {
    const el = portrait.current.querySelector('.hero-portrait-inner');
    const sharp = el.querySelector('.hp-sharp');
    const lens = el.querySelector('.hp-lens');
    // clip-path circle(%) is relative to sqrt((w² + h²) / 2) of the box
    let diag = 0;
    const ro = new ResizeObserver(() => {
      diag = Math.sqrt((el.offsetWidth ** 2 + el.offsetHeight ** 2) / 2);
    });
    ro.observe(el);
    const cur = { x: 50, y: 40, r: 0 };
    const tgt = { x: 50, y: 40, r: 0 };
    const fine = isFinePointer();
    const reduced = prefersReducedMotion();

    let auto;
    if (!fine && !reduced) {
      // touch devices: the lens wanders on its own
      tgt.r = 22;
      auto = gsap.to(tgt, { keyframes: [{ x: 30, y: 30 }, { x: 70, y: 45 }, { x: 45, y: 70 }, { x: 50, y: 40 }], duration: 14, repeat: -1, ease: 'sine.inOut' });
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      const inside = px > -15 && px < 115 && py > -15 && py < 115;
      tgt.x = px;
      tgt.y = py;
      tgt.r = inside ? 24 : 0;
    };
    const tick = () => {
      cur.x += (tgt.x - cur.x) * 0.12;
      cur.y += (tgt.y - cur.y) * 0.12;
      cur.r += (tgt.r - cur.r) * 0.08;
      sharp.style.clipPath = `circle(${cur.r.toFixed(2)}% at ${cur.x.toFixed(2)}% ${cur.y.toFixed(2)}%)`;
      const size = ((cur.r / 100) * diag * 2).toFixed(1);
      lens.style.left = `${cur.x}%`;
      lens.style.top = `${cur.y}%`;
      lens.style.width = lens.style.height = `${size}px`;
    };
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.ticker.remove(tick);
      ro.disconnect();
      auto?.kill();
    };
  }, []);

  return (
    <section id="index" ref={root} className="hero" data-theme="light" data-section="index">
      <div className="hero-grid" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => <span key={i} />)}
      </div>

      <div className="hero-stage" aria-hidden="true">
        {FLOATS.map((f, i) => (
          <div
            key={i}
            className={`fl${f.blur ? ' is-blur' : ''}${f.m ? ' keep-sm' : ''}`}
            data-depth={f.d}
            data-x={f.x}
            style={{ left: `${f.x}%`, top: `${f.y}%`, '--w': f.w, '--blur': `${f.blur || 0}px`, zIndex: f.blur ? 1 : Math.round(f.d * 10) + 3 }}
          >
            <div className="fl-float">
              <div className="fl-in" style={{ rotate: `${f.r || 0}deg` }}>
                <div className="fl-frame">
                  <Img src={f.src} w={f.blur ? 500 : 420} sizes="10vw" alt="" />
                </div>
                {f.label && (
                  <span className="fl-label mono">
                    {f.label}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="hero-portrait" data-depth="0.22" ref={portrait}>
          <div className="hero-portrait-float">
            <div className="hero-portrait-inner">
              <Img src={HERO_IMG.portrait} w={1100} sizes="30vw" eager className="hp-blur" alt="" />
              <Img src={HERO_IMG.portrait} w={1100} sizes="30vw" eager className="hp-sharp" alt="" />
              <span className="hp-lens"><i /></span>
            </div>
          </div>
        </div>

        <div className="hero-glass" data-depth="0.5">
          <div className="hero-glass-float">
            <div className="glass-chrome">
              <i /><i /><i />
            </div>
            <div className="glass-body">
              <span className="glass-big">Portfolio</span>
              <span className="glass-serif">’26</span>
              <span className="mono glass-small">Selected works &amp; experiments<br />2023 — 2026</span>
            </div>
          </div>
        </div>

        <div className="hero-orb" data-depth="1.25">
          <div className="hero-orb-float"><span /></div>
        </div>
      </div>

      <div className="hero-top" style={{ translate: '0 var(--sy, 0)' }}>
        <h2 className="hero-statement">
          <span className="line"><span className="line-inner">Hi, I’m a</span></span>
          <span className="line"><span className="line-inner">Visual Designer!</span></span>
        </h2>
      </div>

      <div className="hero-bottom">
        <div className="hero-name-wrap" data-depth="0.08">
          <h1 className="hero-name" ref={nameRef}>
            <Chars text={SITE.first} className="hero-word" />
            <span className="hero-gap" />
            <Chars text={SITE.last} className="hero-word" />
          </h1>
        </div>
      </div>
    </section>
  );
}
