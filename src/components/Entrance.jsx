import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap.js';
import { prefersReducedMotion } from '../lib/env.js';
import { HERO_IMG } from '../data/heroImages.js';
import sonyWide from '../../Images/Brand strategy.png';

/**
 * Zoom-parallax opening: the camera travels through three layers of project
 * visuals (farthest first). Each layer starts far away, accelerates towards the
 * viewer and flies out of frame, while the real hero assembles behind it.
 *
 * x / y = offset of the image centre from the screen centre (vw / vh),
 * w = width (vw), sm = hidden on phones (fewer layers of detail).
 */
const LAYERS = [
  [
    { src: HERO_IMG.inmall, x: -24, y: -15, w: 14 },
    { src: HERO_IMG.illustrations, x: 21, y: 13, w: 12 },
    { src: sonyWide, x: 5, y: -27, w: 10, sm: 1 },
  ],
  [
    { src: HERO_IMG.concertBands, x: 22, y: -19, w: 15 },
    { src: HERO_IMG.laptopUi, x: -21, y: 17, w: 15 },
    { src: HERO_IMG.toteBag, x: -5, y: -23, w: 7.5, sm: 1 },
  ],
  [
    { src: HERO_IMG.poster, x: -30, y: -5, w: 10 },
    { src: HERO_IMG.sonyCampaign, x: 29, y: 5, w: 9.5 },
    { src: HERO_IMG.ikeaSmartAisle, x: 6, y: 25, w: 9, sm: 1 },
  ],
];

const GAP = 0.38; // seconds between layers
const FLIGHT = 1.7; // seconds for one layer to fly from far away past the viewer

export default function Entrance({ onReveal, onComplete }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    if (prefersReducedMotion()) {
      onReveal();
      onComplete();
      return undefined;
    }
    html.classList.add('is-entering'); // keeps the nav out of the way until the hero arrives
    let tl;
    let cancelled = false;
    const ctx = gsap.context(() => {
      tl = gsap.timeline({ paused: true, onComplete });
      gsap.utils.toArray('.ze-layer').forEach((layer, i) => {
        const at = i * GAP;
        tl.fromTo(layer, { scale: 0.3 }, { scale: 3.4, duration: FLIGHT, ease: 'power2.in' }, at)
          .fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: 'power1.out' }, at)
          .to(layer, { autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, at + FLIGHT - 0.45);
      });
      // the hero starts assembling while the last layer is still in flight
      tl.call(() => {
        html.classList.remove('is-entering');
        setTimeout(onReveal, 0); // hand over to React outside the animation frame
      }, [], GAP * 2 + 0.25);
    }, root);

    // start once the first layer's images are ready (never wait more than 1.2s)
    const first = Array.from(root.current.querySelectorAll('.ze-layer:first-child img'));
    Promise.race([
      Promise.all(first.map((img) => img.decode().catch(() => {}))),
      new Promise((r) => setTimeout(r, 1200)),
    ]).then(() => !cancelled && tl.play());

    return () => {
      cancelled = true;
      html.classList.remove('is-entering');
      ctx.revert();
    };
  }, [onReveal, onComplete]);

  return (
    <div ref={root} className="ze" aria-hidden="true">
      {LAYERS.map((layer, i) => (
        <div className="ze-layer" key={i}>
          {layer.map((img, k) => (
            <img
              key={k}
              src={img.src}
              alt=""
              decoding="async"
              draggable="false"
              className={`ze-img${img.sm ? ' hide-sm' : ''}`}
              style={{ left: `calc(50% + ${img.x}vw)`, top: `calc(50% + ${img.y}vh)`, '--w': img.w }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
