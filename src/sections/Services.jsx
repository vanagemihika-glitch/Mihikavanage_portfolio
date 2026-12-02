import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap.js';
import { isFinePointer, prefersReducedMotion } from '../lib/env.js';
import Img from '../components/Img.jsx';
import { SERVICES } from '../data/site.js';

/**
 * Services list + software marquee. Moved out of About.jsx unchanged so it can
 * sit below the Projects section. The wrapper keeps the same `about` class and
 * theme/section attributes it had as part of the About section, so styling,
 * image treatment, theme and nav behaviour are identical.
 */

const SOFTWARE = ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'After Effects', 'Webflow', 'Framer', 'AI Tools'];

export default function Services() {
  const [activeSvc, setActiveSvc] = useState(-1);
  const svcList = useRef(null);
  const fine = useRef(isFinePointer()).current;

  // —— Services: each band owns its preview (mouse / trackpad only; touch keeps
  // the tap-to-open preview). The image is positioned in the band's own
  // coordinates, follows the cursor and is clamped to — and clipped by — that
  // band, so it can never spill into a neighbouring row or the page.
  useEffect(() => {
    if (!fine) return;
    const list = svcList.current;
    list.classList.add('is-follow');
    const ease = { duration: prefersReducedMotion() ? 0.01 : 0.4, ease: 'power2.out' };
    const OFFSET = 28; // gap between pointer and image
    const FIT = 0.72; // max preview height as a share of its band — leaves room to travel vertically
    const ptr = { x: 0, y: 0 };
    let current = null; // the one band currently under the pointer

    const items = Array.from(list.querySelectorAll('.svc-row')).map((row, i) => {
      const p = row.querySelector('.svc-preview');
      const it = { row, p, i, qx: gsap.quickTo(p, 'x', ease), qy: gsap.quickTo(p, 'y', ease) };

      it.place = (jump) => {
        const r = row.getBoundingClientRect();
        // the preview is 2:1 — keep it shorter than its band so it can follow the cursor up/down
        p.style.width = '';
        const maxH = r.height * FIT;
        if (p.offsetHeight > maxH) p.style.width = `${Math.floor(maxH * 2)}px`;
        const w = p.offsetWidth;
        const h = p.offsetHeight;
        const lx = ptr.x - r.left; // pointer in band coordinates
        const ly = ptr.y - r.top;
        let x = lx + OFFSET;
        if (x + w > r.width) x = lx - OFFSET - w; // flip to the left of the cursor
        x = gsap.utils.clamp(0, Math.max(0, r.width - w), x);
        const y = gsap.utils.clamp(0, Math.max(0, r.height - h), ly - h / 2);
        if (jump) {
          it.qx(x, x);
          it.qy(y, y);
        } else {
          it.qx(x);
          it.qy(y);
        }
      };

      it.onEnter = (e) => {
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        current = it;
        it.place(true); // start right at the cursor — no slide-in from a stale spot
        setActiveSvc(i);
      };
      it.onMove = (e) => {
        if (current !== it) return;
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        it.place(false);
      };
      it.onLeave = () => {
        // stop feeding positions (don't kill the quickTo tween — it's reused on the next enter)
        if (current === it) current = null;
        setActiveSvc((a) => (a === i ? -1 : a));
      };

      row.addEventListener('mouseenter', it.onEnter);
      row.addEventListener('mousemove', it.onMove);
      row.addEventListener('mouseleave', it.onLeave);
      return it;
    });

    // scrolling moves the bands under a still cursor — keep the image inside its band
    const onScroll = () => current && current.place(false);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      items.forEach((it) => {
        it.row.removeEventListener('mouseenter', it.onEnter);
        it.row.removeEventListener('mousemove', it.onMove);
        it.row.removeEventListener('mouseleave', it.onLeave);
        gsap.killTweensOf(it.p);
        it.p.style.width = '';
      });
      window.removeEventListener('scroll', onScroll);
      list.classList.remove('is-follow');
      gsap.set(items.map((it) => it.p), { clearProps: 'transform' });
    };
  }, [fine]);

  // —— Services: the active title eases right with a slight lift; the previous
  // one returns to its exact origin. One tween per title, overwritten on change.
  useEffect(() => {
    const titles = Array.from(svcList.current.querySelectorAll('.svc-title'));
    const rm = prefersReducedMotion();
    titles.forEach((t, i) => {
      const on = i === activeSvc;
      gsap.to(t, {
        x: on && !rm ? 18 : 0,
        scale: on && !rm ? 1.02 : 1,
        duration: rm ? 0.01 : on ? 0.5 : 0.45,
        ease: on ? 'power2.out' : 'power2.inOut',
        overwrite: true,
      });
    });
  }, [activeSvc]);

  useEffect(() => {
    const titles = svcList.current.querySelectorAll('.svc-title');
    return () => {
      gsap.killTweensOf(titles);
      gsap.set(titles, { clearProps: 'transform' });
    };
  }, []);

  return (
    <section className="about" data-theme="dark" data-section="about">
      <div className="about-disciplines">
        <div className="about-dhead" data-fade>
          <h3 className="svc-label">Services</h3>
          <p className="svc-sub">Many hats. One mind.</p>
        </div>
        <ol className="svc-list" ref={svcList} data-stagger onMouseLeave={() => setActiveSvc(-1)}>
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              className={`svc-row${activeSvc === i ? ' is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => !fine && setActiveSvc(i)}
              onFocus={() => setActiveSvc(i)}
              onBlur={() => setActiveSvc(-1)}
              onClick={() => !fine && setActiveSvc((a) => (a === i ? -1 : i))}
            >
              <span className="svc-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-title">{s.title}</span>
              <span className="svc-preview" aria-hidden="true">
                <span className="svc-preview-inner">
                  <Img src={s.img} w={720} alt="" />
                </span>
              </span>
              <span className="svc-plus" aria-hidden="true" />
            </li>
          ))}
        </ol>
        <div className="svc-marquee" role="marquee" aria-label={SOFTWARE.join(', ')}>
          {/* two identical halves (each holding the sequence twice so it always
              overfills the viewport); the track slides exactly one half: -50% */}
          <div className="svc-marquee-track" aria-hidden="true">
            {[0, 1, 2, 3].map((g) => (
              <span key={g} className="svc-marquee-group">
                {SOFTWARE.map((t) => (
                  <span key={t} className="svc-marquee-item">
                    {t}
                    <span className="svc-marquee-dot" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
