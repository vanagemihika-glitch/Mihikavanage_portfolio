import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap.js';
import { prefersReducedMotion } from '../lib/env.js';
import { scrollToTarget } from '../lib/lenis.js';
import { Lines } from '../components/Text.jsx';
import Img from '../components/Img.jsx';
import { HERO_IMG } from '../data/heroImages.js';
import { SITE } from '../data/site.js';

// only the images of the homepage hero's floating composition (src/data/heroImages.js)
// — the same 15 project visuals, so the two ends of the page feel connected. The
// personal portrait (the hero's central photo) is deliberately left out.
const TRAIL = Object.entries(HERO_IMG)
  .filter(([key]) => key !== 'portrait')
  .map(([, src]) => src);

export default function Contact() {
  const root = useRef(null);
  const trail = useRef(null);
  const info = useRef(null);

  // image trail — photographs bloom along the cursor path
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const area = root.current;
    const imgs = Array.from(trail.current.children);
    let last = { x: 0, y: 0 };
    let prev = null; // where the previous image appeared — new ones glide in from there
    let z = 1;

    // shuffled rotation: every image comes up once per round, in random order, never twice in a row
    let bag = [];
    let lastEl = null;
    const nextImg = () => {
      if (!bag.length) {
        bag = gsap.utils.shuffle(imgs.slice());
        if (bag[0] === lastEl && bag.length > 1) bag.push(bag.shift());
      }
      lastEl = bag.shift();
      return lastEl;
    };

    // ——— the interaction zone: from the line under the services marquee (just
    // above this section) down to the divider of the bottom info row, across the
    // section's width. The image layer is sized to exactly this zone each move, so
    // it clips there too; the cursor itself is never restricted.
    const zone = () => {
      const r = area.getBoundingClientRect();
      const marquee = document.querySelector('.svc-marquee');
      const top = marquee ? marquee.getBoundingClientRect().bottom : r.top;
      const bottom = info.current.getBoundingClientRect().top;
      return { left: r.left, right: r.right, top, bottom, sectionTop: r.top, sectionBottom: r.bottom };
    };
    const fitLayer = (zn) => {
      trail.current.style.top = `${zn.top - zn.sectionTop}px`; // negative: reaches up to the line
      trail.current.style.bottom = `${Math.max(0, zn.sectionBottom - zn.bottom)}px`;
    };

    // images sit slightly BELOW the cursor: the cursor is at 35% of the image's
    // height from its top (ANCHOR); as an image fades it drifts gently further down
    const ANCHOR = -35; // yPercent
    const DRIFT = 6; // yPercent added while fading
    const TILT = 0.08; // ±8° rotation adds a little to each side

    // every image is placed so its whole box stays inside the zone — tilt and the
    // fade's drift included — so nothing ever crosses the line or gets clipped
    const keepInside = (el, x, y) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const bottom = trail.current.clientHeight;
      const right = trail.current.clientWidth;
      const minX = w * (0.5 + TILT);
      const maxX = right - w * (0.5 + TILT);
      const minY = h * (-ANCHOR / 100 + TILT);
      const maxY = bottom - h * (1 + ANCHOR / 100 + DRIFT / 100 + TILT);
      return {
        x: minX < maxX ? gsap.utils.clamp(minX, maxX, x) : right / 2,
        y: minY < maxY ? gsap.utils.clamp(minY, maxY, y) : bottom / 2,
      };
    };

    const spawn = (cx, cy) => {
      const el = nextImg();
      const { x, y } = keepInside(el, cx, cy);
      const from = prev || { x, y };
      prev = { x, y };
      z += 1;
      gsap.killTweensOf(el);
      gsap.set(el, {
        x: from.x,
        y: from.y,
        xPercent: -50,
        yPercent: ANCHOR + 4, // starts a touch lower and rises into place
        zIndex: z,
        autoAlpha: 0,
        scale: 0.6,
        rotation: gsap.utils.random(-8, 8),
      });
      gsap.timeline()
        // fades in while gliding from the previous image's spot to the cursor
        .to(el, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 0)
        .to(el, { x, y, yPercent: ANCHOR, scale: 1, duration: 0.8, ease: 'expo.out' }, 0)
        // then softly clears, drifting a little further down
        .to(el, { autoAlpha: 0, scale: 0.9, yPercent: ANCHOR + DRIFT, duration: 0.65, ease: 'power2.in' }, 0.45);
    };

    // smooth exit: anything still showing fades out when the cursor leaves the zone
    let inside = false;
    const leaveZone = () => {
      if (!inside) return;
      inside = false;
      prev = null; // re-entering starts fresh at the cursor
      imgs.forEach((el) => {
        if (gsap.getProperty(el, 'autoAlpha') > 0) {
          gsap.killTweensOf(el);
          gsap.to(el, { autoAlpha: 0, scale: 0.9, duration: 0.45, ease: 'power2.out' });
        }
      });
    };

    const onMove = (e) => {
      const zn = zone();
      const within =
        e.clientY > zn.top && e.clientY < zn.bottom && e.clientX >= zn.left && e.clientX <= zn.right;
      if (!within) {
        leaveZone();
        return;
      }
      inside = true;
      fitLayer(zn); // re-measured each move: the zone shifts as the page scrolls
      const tr = trail.current.getBoundingClientRect();
      const x = e.clientX - tr.left;
      const y = e.clientY - tr.top;
      const dist = Math.hypot(x - last.x, y - last.y);
      const threshold = e.pointerType === 'touch' ? 60 : Math.max(80, tr.width * 0.07);
      if (dist > threshold) {
        last = { x, y };
        spawn(x, y);
      }
    };
    // the zone reaches above this section, so the pointer is followed page-wide
    // (only while this section is mounted) and tested against the zone
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', leaveZone);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', leaveZone);
    };
  }, []);

  return (
    <section id="contact" ref={root} className="contact" data-theme="dark" data-section="contact">
      <div className="contact-trail" ref={trail} aria-hidden="true">
        {TRAIL.map((src, i) => (
          <div className="trail-img" key={i}>
            <Img src={src} w={420} sizes="14vw" alt="" />
          </div>
        ))}
      </div>

      <div className="sec-labels mono contact-labels">
        {/* side cells left empty so the hint stays in the centre column */}
        <span aria-hidden="true" />
        <span className="hide-sm contact-hint">Move your cursor ✦</span>
        <span aria-hidden="true" />
      </div>

      <div className="contact-stage">
        <Lines
          as="h2"
          className="contact-title"
          lines={['Have an idea?', 'Let’s bring your', 'ideas to life.']}
        />
      </div>

      <div className="contact-grid" ref={info}>
        <div className="contact-col" data-fade>
          <span className="mono contact-k">[ Write ]</span>
          <a className="contact-ul contact-mail" href={`mailto:${SITE.email}`} data-cursor="open" data-cursor-text="Say hi">
            <span>{SITE.email}</span>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
        <div className="contact-col" data-fade data-delay="0.1">
          <span className="mono contact-k">[ Follow ]</span>
          <a className="contact-ul contact-link" href={SITE.instagram.url} target="_blank" rel="noreferrer">
            <span>Instagram</span>
            <i aria-hidden="true">↗</i>
          </a>
          <a className="contact-ul contact-link" href={SITE.linkedin.url} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
        <div className="contact-col" data-fade data-delay="0.2">
          <span className="mono contact-k">[ Based ]</span>
          <span className="contact-place">{SITE.location}</span>
          <a className="contact-phone" href={`tel:${SITE.phone.tel}`}>
            {SITE.phone.label}
          </a>
        </div>
        <button
          className="contact-top"
          onClick={() => scrollToTarget(0, { duration: 2.2 })}
          data-cursor="top"
          aria-label="Back to top"
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="topc" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text className="mono">
              <textPath href="#topc" textLength="274" lengthAdjust="spacing">
                Back to top • Back to top •
              </textPath>
            </text>
          </svg>
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </section>
  );
}
