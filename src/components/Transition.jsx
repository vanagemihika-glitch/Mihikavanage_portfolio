import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ScrollTrigger } from '../lib/gsap.js';
import { scrollToTarget } from '../lib/lenis.js';

/**
 * Site navigation. Pages open directly: no full-screen curtain between routes.
 * (The first-visit entrance animation is separate — see Entrance.jsx in App.jsx —
 * and still plays once per visit.)
 *
 * `go(to)` is used by the nav and every TLink:
 *   · same page → scrolls to the #section (or to the top)
 *   · other page → navigates straight away; the destination page handles its own
 *     scroll position (e.g. Home scrolls to #work / #about on arrival)
 */
const Ctx = createContext({ go: () => {} });
export const useTransition = () => useContext(Ctx);

export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const navigated = useRef(false);

  const go = useCallback(
    (to) => {
      const [path, hash] = to.split('#');
      const target = path || '/';
      if (target === location.pathname) {
        if (hash) scrollToTarget(`#${hash}`);
        else scrollToTarget(0);
        return;
      }
      navigated.current = true;
      navigate(to);
    },
    [location.pathname, navigate]
  );

  // once the new route has rendered, re-measure scroll-driven animations
  useEffect(() => {
    if (!navigated.current) return;
    navigated.current = false;
    const id = setTimeout(() => ScrollTrigger.refresh(), 140);
    return () => clearTimeout(id);
  }, [location.key]);

  return <Ctx.Provider value={{ go }}>{children}</Ctx.Provider>;
}

/** In-site link: opens the page directly (keeps normal new-tab behaviour). */
// eslint-disable-next-line no-unused-vars
export function TLink({ to, label = '', children, className = '', ...rest }) {
  const { go } = useTransition();
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
