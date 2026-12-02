import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap } from '../lib/gsap.js';
import { getLenis } from '../lib/lenis.js';
import { NAV, SITE } from '../data/site.js';
import { useTransition } from './Transition.jsx';

export default function Nav() {
  const { go } = useTransition();
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState('index');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef(null);
  const isHome = location.pathname === '/';

  // Sections broadcast when they become active (see Home.jsx)
  useEffect(() => {
    const on = (e) => setActive(e.detail);
    window.addEventListener('section-change', on);
    return () => window.removeEventListener('section-change', on);
  }, []);

  useEffect(() => {
    if (!isHome) setActive(location.pathname === '/about' ? 'about' : 'work');
  }, [isHome, location.pathname]);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 200);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // mobile menu animation
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      gsap.timeline()
        .set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' })
        .fromTo(el.querySelectorAll('.menu-link .line-inner'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out' }, '-=0.35');
    } else {
      lenis?.start();
      gsap.to(el, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.6,
        ease: 'expo.inOut',
        onComplete: () => gsap.set(el, { visibility: 'hidden' }),
      });
    }
  }, [open]);

  const goTo = (id) => {
    setOpen(false);
    go(id === 'index' ? '/' : `/#${id}`, id === 'index' ? 'Home' : NAV.find((n) => n.id === id)?.label);
  };

  // About page "← Back": the previous page within the site, or the homepage when
  // the About page was opened directly (React Router keeps an index in history.state)
  const isAbout = location.pathname === '/about';
  const goBack = () => {
    setOpen(false);
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else go('/');
  };

  return (
    <>
      <header className={`nav${hidden && !open ?' is-hidden' : ''}${open ? ' is-open' : ''}${isHome && active === 'index' ? ' on-hero' : ''}`}>
        {isAbout ? (
          // About page only: a minimal back button in the name's place
          <button className="nav-logo nav-back" onClick={goBack} aria-label="Back to the previous page">
            <span aria-hidden="true">←</span> Back
          </button>
        ) : (
          <button className="nav-logo" onClick={() => goTo('index')} aria-label="Mihika Vanage — home">
            {SITE.name}
          </button>
        )}
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => goTo(n.id)} className={`nav-link${active === n.id ? ' is-active' : ''}`}>
              <span className="nav-slash">/</span>
              <span className="nav-text">{n.label}</span>
            </button>
          ))}
        </nav>
        <button className="nav-burger mono" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      <div ref={menuRef} className="menu" aria-hidden={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <button className="menu-link" onClick={() => goTo(n.id)}>
                <span className="line">
                  <span className="line-inner">
                    <span className="mono menu-no">0{i + 1}</span>
                    {n.label}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="menu-foot mono">
          <span>{SITE.location}</span>
        </div>
      </div>
    </>
  );
}
