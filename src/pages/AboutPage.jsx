import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { initScrollFX } from '../lib/scrollfx.js';
import { resetScroll } from '../lib/lenis.js';
import { setTheme } from '../lib/theme.js';
import { prefersReducedMotion } from '../lib/env.js';
import { useIntroDone } from '../components/Intro.jsx';
import { Chars } from '../components/Text.jsx';
import AboutCarousel from '../components/AboutCarousel.jsx';
import AboutJourney from '../components/AboutJourney.jsx';
// the five personal photographs — used only on this page
import awardImg from '../../Images/Award.png';
import danceImg from '../../Images/Dance.png';
import idacImg from '../../Images/IDAC.png';
import crownImg from '../../Images/Miss teen india 2023.jpeg';
import photoImg from '../../Images/Photography.jpeg';

/**
 * ABOUT PAGE — "Life beyond my artboard".
 * Editorial story: hero → "the rest of me" carousel → design journey.
 * Copy lives in the constants below so it is easy to edit.
 */

const LEAD =
  'Hi, I’m Mihika, a designer, dreamer and curious soul. I love creating, travelling, dancing, collecting experiences and occasionally wearing a crown. Always finding inspiration in new places, little moments and unexpected adventures.';

// "The rest of me" carousel, in display order (loops back to the first).
// fit 'contain' shows the whole photo inside the shared frame (nothing cropped).
// w / h must match the image file — the carousel sizes 'contain' photos from them.
const SLIDES = [
  {
    src: crownImg,
    w: 993,
    h: 1280,
    alt: 'Mihika wearing a pageant crown during her Miss Teen India 2023 journey',
    label: 'Crown',
    heading: 'A National Recognition',
    body: 'Crowned as Miss Teen India 2023.',
    position: '50% 20%',
  },
  {
    src: danceImg,
    w: 941, // portrait file (Images/Dance.png)
    h: 1247,
    alt: 'Silhouette of Mihika dancing against a sunset by the sea',
    label: 'Dance',
    heading: 'Rhythm Within',
    body: 'Finding freedom, expression and joy through movement.',
    fit: 'contain',
  },
  {
    src: idacImg,
    w: 402,
    h: 575,
    alt: 'Mihika holding the IDAC 2025 Mumbai trophy',
    label: 'IDAC Award',
    heading: 'Design Recognised',
    body: 'A proud milestone celebrating creativity and design.',
    position: '50% 25%',
  },
  {
    src: awardImg,
    w: 1086, // portrait file (Images/Award.png)
    h: 1448,
    alt: 'Mihika receiving the Stellar Student award on stage at ATLAS SkillTech University',
    label: 'Purple Blazer Award',
    heading: 'A Moment to Remember',
    body: 'Celebrating milestones, hard work and the people who made them special.',
    fit: 'contain',
  },
  {
    src: photoImg,
    w: 1038,
    h: 1280,
    alt: 'Mihika taking a photograph with her camera outdoors',
    label: 'Photography',
    heading: 'Behind the Lens',
    body: 'Capturing little moments and seeing the world through a different frame.',
    position: '50% 40%',
  },
];

const JOURNEY_INTRO =
  'From curious creator to designer, my path has been shaped by a passion for crafting purposeful, user-centered digital experiences blending strategic management and design systems into projects.';

const EXPERIENCE = [
  { role: 'UI/UX Designer', org: 'ConnexSoul', date: "Jan'26 – July'26" },
  { role: 'UI/UX Designer', org: 'Aether Labs', date: "Dec'25 – Jan'26" },
  { role: 'Team Lead', org: 'Maharashtra CSR Summit 2025', date: "Jan'25 – June'25" },
  { role: 'Design Intern', org: 'Shreela Sharan Architects', date: "Jan'25 – Mar'25" },
];

export default function AboutPage() {
  const root = useRef(null);
  const introDone = useIntroDone();

  // scroll choreography
  useLayoutEffect(() => {
    resetScroll();
    setTheme('dark', true);
    const ctx = gsap.context(() => {
      initScrollFX(root.current); // shared: line reveals, fades, staggers, parallax, word brightening
      if (prefersReducedMotion()) return;

      // photographs: the frame opens and scales up while the image settles from a zoom
      gsap.utils.toArray('.ab-photo-frame').forEach((frame) => {
        const img = frame.querySelector('img');
        const d = parseFloat(frame.dataset.delay || 0);
        gsap
          .timeline({ scrollTrigger: { trigger: frame, start: 'top 86%', once: true } })
          .fromTo(
            frame,
            { clipPath: 'inset(14% 12% 14% 12%)', scale: 0.9, autoAlpha: 0 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, autoAlpha: 1, duration: 1.7, ease: 'expo.out' },
            d
          )
          .fromTo(img, { scale: 1.28 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, d);
      });

      // hero heading drifts up and dims as the story begins
      gsap.to('.ab-hero-title', {
        yPercent: -10,
        autoAlpha: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: '.ab-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // (the experience section animates itself — see components/AboutJourney.jsx)
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  // the header's live clock ("Mumbai 00:00 IST") is hidden on this page only
  useLayoutEffect(() => {
    document.documentElement.classList.add('ab-no-clock');
    return () => document.documentElement.classList.remove('ab-no-clock');
  }, []);

  // hero entrance — waits for the loader on a direct visit
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, delay: 0.55, defaults: { ease: 'expo.out' } });
      tl.from('.ab-hero-title .char', { yPercent: 115, duration: 1.4, stagger: 0.028 }).from(
        '.ab-hero-fade',
        { autoAlpha: 0, y: 20, duration: 1.1, stagger: 0.08 },
        0.55
      );
      if (introDone) tl.play();
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <article ref={root} className="ab">
      {/* ——— HERO */}
      <header className="ab-hero" data-theme="dark">
        <h1 className="ab-hero-title" aria-label="Life beyond my artboard.">
          <span className="ab-hero-line" aria-hidden="true">
            <Chars text="Life" /> <Chars text="beyond" />
          </span>
          <span className="ab-hero-line" aria-hidden="true">
            <Chars text="my" /> <Chars text="artboard." />
          </span>
        </h1>

        <div className="ab-hero-foot">
          <span className="ab-hero-cue mono ab-hero-fade">Scroll ↓</span>
          <p className="ab-hero-lead ab-hero-fade">{LEAD}</p>
        </div>
      </header>

      {/* ——— STORY: five moments in a 3D carousel (src/components/AboutCarousel.jsx) */}
      <section className="ab-story" data-theme="dark">
        <AboutCarousel slides={SLIDES} />
      </section>

      {/* ——— DESIGN JOURNEY: numbered index left, heading right (src/components/AboutJourney.jsx) */}
      <section className="ab-exp" data-theme="dark">
        <AboutJourney items={EXPERIENCE} heading={['Discovery,', 'Design &', 'Journey']} subtitle={JOURNEY_INTRO} />
      </section>
    </article>
  );
}
