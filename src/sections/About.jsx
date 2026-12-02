import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { prefersReducedMotion } from '../lib/env.js';
import Img from '../components/Img.jsx';
import { TLink } from '../components/Transition.jsx';
import aboutPortrait from '../../Images/About image.jpeg';

// the headline is split where the photograph opens up between the two halves;
// each half is set in two rows so both sides balance around the photo
const HELLO = 'Hi, I design with curiosity & caffeine.';
const HELLO_LEFT = [['Hi,', 'I'], ['design', 'with']];
const HELLO_RIGHT = [['curiosity'], ['&', 'caffeine.']];

// revealed by the 3D roll once the split composition has settled
const PARA_LEFT =
  'A professional daydreamer, idea collector, and creative soul. Usually dancing, travelling, clicking, or striking a pose. Always curious, always creating, with too many tabs open!'; // non-breaking spaces keep the closing phrase together
const PARA_RIGHT =
  'I turn wild ideas into delightful digital experiences, with a love for UI/UX, visual storytelling, and interactions that just click.';

function HelloHalf({ rows, side }) {
  return (
    <span className={`hello-half is-${side}`} aria-hidden="true">
      {rows.map((row, r) => (
        <span key={r}>
          {r > 0 && ' '}
          <span className="hello-row">
            {row.map((w, i) => (
              <span key={i}>
                {i > 0 && ' '}
                <span className="hello-word">
                  <span className="hello-word-in">{w}</span>
                </span>
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function About() {
  const root = useRef(null);
  const hello = useRef(null);

  // —— Intro: the headline rises in word by word; once it is complete the two
  // halves glide apart (Flip, so the final layout is pure CSS and stays
  // responsive) while the photograph grows out of the gap between them.
  // On scroll the whole composition recedes into the services below.
  useLayoutEffect(() => {
    const stage = hello.current;
    const line = stage.querySelector('.hello-line');
    const [left, right] = stage.querySelectorAll('.hello-half');
    const photo = stage.querySelector('.hello-photo');
    const wordBoxes = stage.querySelectorAll('.hello-word');
    const words = stage.querySelectorAll('.hello-word-in');
    const halves = [left, right];
    const paras = stage.querySelectorAll('.hello-para');
    let opened = false;
    let animating = false;

    // side-by-side (photo dead centre, equal gaps) when the sentence starts on
    // one line and both halves fit at the width of the wider one; otherwise the
    // halves stack above and below (words then never cross paths)
    const applyMode = () => {
      const wasOpen = line.classList.contains('is-open');
      line.classList.remove('is-stacked', 'is-open');
      const oneLine = Math.abs(left.offsetTop - right.offsetTop) < 2;
      line.classList.add('is-open');
      const gap = parseFloat(getComputedStyle(line).columnGap) || 0;
      const need = 2 * Math.max(left.offsetWidth, right.offsetWidth) + photo.offsetWidth + 2 * gap;
      const fits = oneLine && need <= line.clientWidth + 1;
      if (!wasOpen) line.classList.remove('is-open');
      line.classList.toggle('is-stacked', !fits);
      stage.classList.toggle('is-stacked', !fits); // reserves the right height up front
      if (opened) placeParas();
    };

    // the paragraphs are positioned from the photo's real layout box (transforms
    // ignored), so they are centred on it / spaced from it exactly in every mode.
    // Set on the stage (inherited): the inner wrapper is scroll-animated, and
    // ScrollTrigger restores its inline style on refresh.
    function placeParas() {
      stage.style.setProperty('--photo-top', `${photo.offsetTop}px`);
      stage.style.setProperty('--photo-bottom', `${photo.offsetTop + photo.offsetHeight}px`);
    }
    applyMode();

    // the point between the end of the left half and the start of the right
    // half, where the photograph is born (same line → between them; wrapped → between the lines)
    const seam = () => {
      const L = left.getBoundingClientRect();
      const R = right.getBoundingClientRect();
      const sameLine = Math.abs(L.top - R.top) < L.height / 2;
      return sameLine
        ? { x: (L.right + R.left) / 2, y: (L.top + L.bottom) / 2 }
        : { x: (L.left + L.right + R.left + R.right) / 4, y: (L.bottom + R.top) / 2 };
    };

    const ctx = gsap.context((self) => {
      if (prefersReducedMotion()) {
        applyMode();
        line.classList.add('is-open');
        opened = true;
        placeParas();
        gsap.set(halves, { autoAlpha: 0 });
        gsap.set(paras, { autoAlpha: 1 });
        return;
      }

      gsap.set(words, { yPercent: 115 });
      gsap.set(photo, { scale: 0.35, autoAlpha: 0 });

      self.add('open', () => {
        applyMode();
        const from = seam();
        // every word glides from its place in the sentence to its place in the
        // split layout (FLIP), so nothing jumps or reflows mid-animation
        const before = Array.from(wordBoxes, (w) => w.getBoundingClientRect());
        line.classList.add('is-open');
        const after = Array.from(wordBoxes, (w) => w.getBoundingClientRect());
        opened = true;
        placeParas();
        animating = true;
        const P = photo.getBoundingClientRect();
        const dx = from.x - (P.left + P.right) / 2;
        const dy = from.y - (P.top + P.bottom) / 2;
        const img = photo.querySelector('img');
        const D = 1.5;
        const EASE = 'power3.inOut';
        const tl = gsap.timeline({
          onComplete: () => {
            animating = false;
            gsap.set(wordBoxes, { clearProps: 'transform' });
            gsap.set(photo, { clearProps: 'x,y' });
          },
        });
        // rows part vertically first, then the halves slide apart sideways, so
        // words on different rows never pass through each other
        const Y_DUR = D * 0.55;
        const X_AT = D * 0.22;
        const X_DUR = D - X_AT;
        wordBoxes.forEach((w, i) => {
          const wx = before[i].left - after[i].left;
          const wy = before[i].top - after[i].top;
          tl.fromTo(w, { y: wy }, { y: 0, duration: Y_DUR, ease: 'power2.inOut' }, 0).fromTo(
            w,
            { x: wx },
            { x: 0, duration: X_DUR, ease: EASE },
            X_AT
          );
        });
        // the photo is born at the seam and travels/grows in step with the
        // sideways slide, so the gap always opens ahead of it
        tl.fromTo(photo, { x: dx, y: dy }, { x: 0, y: 0, duration: X_DUR, ease: EASE }, X_AT)
          .fromTo(photo, { scale: 0.01 }, { scale: 1, duration: X_DUR, ease: EASE }, X_AT)
          .to(photo, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, X_AT + 0.1);
        if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out' }, X_AT);

        // —— Roll: 2s after the split has settled, both halves roll away on the
        // X axis (a rotating text panel) and the paragraphs roll in behind them.
        // One tween drives both sides, so they share timing, duration and easing.
        tl.addLabel('split-done', D);
        // Clean hand-off (no overlapping text): the headline is fully gone by the
        // time it turns edge-on, and only then does the paragraph roll in.
        const ROLL = { transformPerspective: 900, transformOrigin: '50% 50% -0.35em' };
        const OUT = 0.6;
        tl.to(halves, { ...ROLL, rotationX: 90, yPercent: -30, duration: OUT, ease: 'power2.in' }, 'split-done+=2')
          .to(halves, { autoAlpha: 0, duration: OUT * 0.75, ease: 'power1.in' }, `split-done+=${2 + OUT * 0.25}`)
          .fromTo(
            paras,
            { ...ROLL, rotationX: -90, yPercent: 30, autoAlpha: 0 },
            { rotationX: 0, yPercent: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out' },
            `split-done+=${2 + OUT}`
          );
      });

      const intro = gsap.timeline({ paused: true });
      intro
        .to(words, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: 0.1 })
        .add(() => self.open(), '-=0.35');

      ScrollTrigger.create({
        trigger: stage,
        start: 'top 55%',
        once: true,
        onEnter: () => intro.play(),
      });

      // scroll-out: the composition trails the scroll (stays in view longer),
      // recedes and dims while the photo slowly zooms, so the services below
      // rise over it instead of arriving after an empty gap
      const out = { trigger: stage, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true };
      gsap.to('.about-hello-inner', {
        y: () => window.innerHeight * 0.12,
        scale: 0.94,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: out,
      });
      gsap.to('.hello-photo-inner', { scale: 1.12, ease: 'none', scrollTrigger: { ...out } });
    }, stage);

    let raf;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => !animating && applyMode());
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      ctx.revert();
      line.classList.remove('is-open', 'is-stacked');
      stage.classList.remove('is-stacked');
      stage.style.removeProperty('--photo-top');
      stage.style.removeProperty('--photo-bottom');
    };
  }, []);

  return (
    <section id="about" ref={root} className="about" data-theme="dark" data-section="about">
      <div className="about-hello" ref={hello}>
        <div className="about-hello-inner">
          <h2 className="hello-line" aria-label={HELLO}>
            <HelloHalf rows={HELLO_LEFT} side="left" />
            <span className="hello-photo">
              <span className="hello-photo-inner">
                <span className="hello-photo-zoom">
                  <Img src={aboutPortrait} w={800} alt="Portrait of Mihika" />
                </span>
              </span>
              {/* entry to the About page: the whole photo is the target, the
                  arrow only surfaces on hover / focus */}
              <TLink
                to="/about"
                label="About"
                className="hello-more"
                aria-label="More about me"
                data-cursor="open"
                data-cursor-text="Know me"
              >
                <span className="hello-more-arrow" aria-hidden="true">
                  <svg className="hm-a hm-a1" viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
                  <svg className="hm-a hm-a2" viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
                </span>
              </TLink>
            </span>{' '}
            <HelloHalf rows={HELLO_RIGHT} side="right" />
          </h2>
          <p className="hello-para is-left"><span className="hello-para-text">{PARA_LEFT}</span></p>
          <p className="hello-para is-right"><span className="hello-para-text">{PARA_RIGHT}</span></p>
        </div>
      </div>
    </section>
  );
}
