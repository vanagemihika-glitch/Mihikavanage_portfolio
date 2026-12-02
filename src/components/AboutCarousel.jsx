import { useCallback, useEffect, useRef, useState } from 'react';
import '../styles/about-carousel.css';

/**
 * ABOUT CAROUSEL — "The rest of me" (About page only).
 * Five-card coverflow: one large image in the centre, a smaller dimmed image on
 * each side, and the outermost two smaller and darker still. Every card is
 * positioned purely by its offset from the active card (−2 … +2), so moving one
 * step shifts every offset and CSS transitions carry each card to its new place.
 * The one card that loops round is handed over off-stage (see `go`). Loops endlessly.
 *
 * Self-contained: own state, own listeners on its own elements, own `abc-`
 * styles. Uses CSS transitions only (no animation library, no global hooks).
 *
 * slides: [{ src, w, h, alt, heading, body, fit?, position? }]
 *   fit       'cover' (fills the frame) or 'contain' (whole image, nothing cut)
 *   position  object-position for 'cover', to keep the subject in frame
 */

const DURATION = 900; // ms — keep in step with --abc-dur in about-carousel.css
const SWIPE = 40; // px of horizontal travel that counts as a swipe
const FRAME = 4 / 5; // card shape (width / height) — keep in step with --abc-ratio

export default function AboutCarousel({ slides }) {
  const n = slides.length;
  const [active, setActive] = useState(0);
  const busy = useRef(false);
  const timer = useRef(0);
  const drag = useRef(null);

  // All five cards are on show, so the card that loops round (outermost on one
  // side → outermost on the other) must not slide back across the stage. It
  // leaves outwards (fading) in the first half of the move, jumps unseen to the
  // far side, and slides into its new place in the second half.
  const [wrap, setWrap] = useState(null); // { i, pos?, dur } override for that card
  const wrapTimers = useRef([]);
  const activeRef = useRef(0);
  activeRef.current = active;

  const clearWrapTimers = () => {
    wrapTimers.current.forEach((t) => {
      clearTimeout(t);
      cancelAnimationFrame(t);
    });
    wrapTimers.current = [];
  };

  const go = useCallback(
    (dir) => {
      if (busy.current) return; // ignore rapid repeats until the move settles
      busy.current = true;
      clearWrapTimers();

      const half = DURATION / 2;
      const far = Math.floor(n / 2); // 2 for five cards
      const w = (activeRef.current - far * dir + n * 2) % n; // the card that loops round
      setWrap({ i: w, pos: -(far + 1) * dir, dur: half }); // 1 — out past the edge
      setActive((a) => (a + dir + n) % n);

      wrapTimers.current.push(
        setTimeout(() => {
          setWrap({ i: w, pos: (far + 1) * dir, dur: 0 }); // 2 — jump, unseen, to the other edge
          const r1 = requestAnimationFrame(() => {
            const r2 = requestAnimationFrame(() => {
              setWrap({ i: w, dur: half }); // 3 — slide into its new place
              wrapTimers.current.push(setTimeout(() => setWrap(null), half));
            });
            wrapTimers.current.push(r2);
          });
          wrapTimers.current.push(r1);
        }, half)
      );

      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        busy.current = false;
      }, DURATION);
    },
    [n]
  );

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      clearWrapTimers();
    },
    []
  );

  // offset of slide i from the active one, wrapped into −2 … +2
  const offset = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  // touch / pen swipe (mouse users have the arrows)
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };

  const s = slides[active];

  return (
    <div className="abc" role="region" aria-roledescription="carousel" aria-label="The rest of me" onKeyDown={onKeyDown}>
      <div
        className="abc-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {slides.map((sl, i) => {
          const o = offset(i);
          const ov = wrap && wrap.i === i ? wrap : null;
          const pos = ov && ov.pos !== undefined ? ov.pos : Math.max(-3, Math.min(3, o));
          return (
            <figure
              key={sl.alt}
              className={`abc-card${o === 0 ? ' is-active' : ''}`}
              data-pos={pos}
              style={ov ? { '--abc-dur': `${ov.dur}ms` } : undefined}
              aria-hidden={o !== 0}
            >
              {/* photo + its veil share one box: the full frame (cover), or just the
                  photo's own area when it is shown whole (contain) */}
              <span
                className={`abc-photo${
                  sl.fit === 'contain' ? (sl.w / sl.h < FRAME ? ' is-contain is-tall' : ' is-contain is-wide') : ''
                }`}
                style={sl.fit === 'contain' ? { aspectRatio: `${sl.w} / ${sl.h}` } : undefined}
              >
                <img
                  src={sl.src}
                  width={sl.w}
                  height={sl.h}
                  alt={sl.alt}
                  style={sl.position ? { objectPosition: sl.position } : undefined}
                  loading="eager"
                  decoding="async"
                  draggable="false"
                />
                <span className="abc-shade" aria-hidden="true" />
              </span>
            </figure>
          );
        })}

        <button type="button" className="abc-arrow is-prev" onClick={() => go(-1)} aria-label="Previous image">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </button>
        <button type="button" className="abc-arrow is-next" onClick={() => go(1)} aria-label="Next image">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5 L16 12 L9 19" />
          </svg>
        </button>
      </div>

      {/* caption: re-keyed on change so it fades and rises in afresh */}
      <div className="abc-text" aria-live="polite">
        <div key={active} className="abc-text-in">
          <h3 className="abc-heading">{s.heading}</h3>
          <p className="abc-body">{s.body}</p>
        </div>
      </div>
    </div>
  );
}
