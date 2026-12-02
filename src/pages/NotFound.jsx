import { useLayoutEffect } from 'react';
import { setTheme } from '../lib/theme.js';
import { resetScroll } from '../lib/lenis.js';
import { TLink } from '../components/Transition.jsx';

export default function NotFound() {
  useLayoutEffect(() => {
    resetScroll();
    setTheme('dark', true);
  }, []);
  return (
    <section className="notfound" data-theme="dark">
      <span className="mono">(404) — Lost in the blur</span>
      <h1>
        Nothing <em className="serif">here</em>.
      </h1>
      <TLink to="/" label="Index" className="cs-btn mono">
        ← Back to index
      </TLink>
    </section>
  );
}
