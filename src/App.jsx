import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap.js';
import { initLenis, getLenis } from './lib/lenis.js';
import { setTheme } from './lib/theme.js';
import { TransitionProvider } from './components/Transition.jsx';
import { IntroContext } from './components/Intro.jsx';
import Cursor from './components/Cursor.jsx';
import Nav from './components/Nav.jsx';
import Entrance from './components/Entrance.jsx';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  // the zoom-parallax entrance runs once per page load (App stays mounted while
  // navigating, so it never replays; a refresh / new visit plays it again)
  const [entranceOn, setEntranceOn] = useState(true);

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    setTheme('light', true);
    initLenis().stop();
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  const finishIntro = useCallback(() => {
    setIntroDone(true);
    getLenis()?.start();
  }, []);
  const endEntrance = useCallback(() => setEntranceOn(false), []);

  return (
    <IntroContext.Provider value={introDone}>
      <TransitionProvider>
        <Cursor />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CasePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <div className="grain" aria-hidden="true" />
        {entranceOn && <Entrance onReveal={finishIntro} onComplete={endEntrance} />}
      </TransitionProvider>
    </IntroContext.Provider>
  );
}
