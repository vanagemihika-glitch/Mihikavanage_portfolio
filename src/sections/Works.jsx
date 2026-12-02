import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { prefersReducedMotion } from '../lib/env.js';
import { TLink } from '../components/Transition.jsx';
import Img from '../components/Img.jsx';
import { PROJECTS } from '../data/projects.js';
import { HERO_IMG } from '../data/heroImages.js';
import ikeaImg from '../../Images/IKEA HORIZONTAL.png';
import sonyImg from '../../Images/Brand strategy.png';
import publicationImg from '../../Images/Lapatta ladies ( cover pictur.jpg';

/**
 * Showcase image per project (real files from /Images).
 * ratio = frame shape (matches the file's own proportions as closely as possible),
 * w     = width as a % of the central column.
 */
const SHOWCASE = {
  hampi: { src: HERO_IMG.hampi, ratio: '16 / 9', w: 78, title: 'BRANDING', year: '2026' },
  'ikea-smart-aisle': { src: ikeaImg, ratio: '16 / 9', w: 78, title: 'DESIGN RESEARCH & INTERVENTION', year: '2026' },
  'sony-aerolife': { src: sonyImg, ratio: '16 / 9', w: 78, title: 'DIGITAL STRATEGIES & CAMPAIGN', year: '2026' },
  'utmt-society': { src: publicationImg, ratio: '16 / 9', w: 78, title: 'PUBLICATION DESIGN', year: '2026' },
};

// the showcase shows the first four projects of the collection
const FEATURED = PROJECTS.slice(0, 4);

// intro heading, split into lines → words for the reveal
const INTRO_LINES = ['A glimpse', 'into my work.'];


export default function Works() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // once the last project has scrolled past, the heading hands over to the closing line
      ScrollTrigger.create({
        trigger: '.sw-end',
        start: 'top 28%',
        end: 'bottom top',
        toggleClass: { targets: '.sw', className: 'is-closing' },
      });

      if (prefersReducedMotion()) return;

      // intro heading: words rise and fade in one after another
      gsap.from('.sw-featured .sw-word', {
        yPercent: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.05,
        scrollTrigger: { trigger: '.sw', start: 'top 35%', toggleActions: 'play none none reverse' },
      });

      // project images open like a window as they scroll in: the frame unmasks and
      // grows from ~78% to full size by the screen centre, while the photo inside
      // eases out of a zoom; then it drifts gently as it leaves (no shrinking)
      gsap.utils.toArray('.sw-media').forEach((el) => {
        const img = el.querySelector('img');
        const st = { trigger: el, start: 'top bottom', end: 'center center', scrub: 0.6 };
        // the frame itself stays fully opaque (black) so the heading behind never shows
        // through a card; only the photo inside fades up from dim
        gsap.fromTo(
          el,
          { scale: 0.78, clipPath: 'inset(10% 8% 10% 8%)' },
          { scale: 1, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st }
        );
        if (!img) return;
        gsap.fromTo(
          img,
          { scale: 1.3, yPercent: -6, opacity: 0.45 },
          { scale: 1.04, yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { ...st } }
        );
        gsap.to(img, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'center center', end: 'bottom top', scrub: 0.6 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={root} className="works" data-theme="dark" data-section="work" data-cursor="dot">
      <div className="sw">
        {/* heading stays centred on screen while the projects scroll over it;
            at the very end it gives way to the closing line */}
        <div className="sw-pin">
          <div className="sw-pin-inner">
            <h2 className="sw-heading sw-featured">
              {INTRO_LINES.map((line) => (
                <span className="sw-line" key={line}>
                  {line.split(' ').map((w, i) => (
                    <span className="sw-word" key={i}>
                      {w}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
            <p className="sw-heading sw-closing">
              <span>Until the</span>
              <span>next one.</span>
            </p>
          </div>
        </div>

        <div className="sw-list">
          {FEATURED.map((p, i) => {
            const s = SHOWCASE[p.slug];
            if (!s) return null;
            const title = s.title || p.title;
            const year = s.year || p.year;
            return (
              <article
                key={p.slug}
                className={`sw-item${i % 2 ? ' is-right' : ''}`}
                style={{ '--w': `${s.w}%`, '--ratio': s.ratio }}
              >
                <TLink to={`/work/${p.slug}`} label={title} className="sw-link" aria-label={`${title} — ${year}`}>
                  <div className="sw-media" data-cursor="arrow">
                    <Img src={s.src} w={1600} alt={title} />
                  </div>
                  <div className="sw-meta">
                    <span className="sw-name">{title}</span>
                    <span className="sw-year">[{year}]</span>
                  </div>
                </TLink>
              </article>
            );
          })}
        </div>

        {/* closing space: the heading comes to rest here, centred, as the final statement */}
        <div className="sw-end" aria-hidden="true" />
      </div>
    </section>
  );
}
