import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { initScrollFX } from '../lib/scrollfx.js';
import { resetScroll, scrollToTarget } from '../lib/lenis.js';
import { setTheme } from '../lib/theme.js';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Works from '../sections/Works.jsx';
import Services from '../sections/Services.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  const root = useRef(null);
  const { hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      resetScroll();
      setTheme('light', true);
    }
    const ctx = gsap.context(() => {
      initScrollFX(root.current);
      // tell the nav which section is in view
      root.current.querySelectorAll('[data-section]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) =>
            self.isActive && window.dispatchEvent(new CustomEvent('section-change', { detail: el.dataset.section })),
        });
      });
    }, root);

    let t;
    if (hash) {
      t = setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToTarget(hash, { immediate: true, force: true });
      }, 60);
    }
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
    // run once per mount; hash changes on the same page are handled by the nav
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className="home">
      <Hero />
      <About />
      <Works />
      <Services />
      <Contact />
    </div>
  );
}
