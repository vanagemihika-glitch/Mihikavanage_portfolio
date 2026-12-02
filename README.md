# Mihika Vanage — Portfolio

React + Vite + GSAP (ScrollTrigger, Draggable, Inertia) + Lenis smooth scroll.

```bash
npm install
npm run dev      # local dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # serve the build
```

## Replacing placeholder content

All content lives in `src/data/` — you never need to touch components to update the site.

| File | What it controls |
| --- | --- |
| `src/data/site.js` | Name, statement, descriptor, email, Instagram, LinkedIn, disciplines, tools |
| `src/data/projects.js` | The six case studies: titles, text, palette, typeface, cover, thumbnails, gallery |
| `src/data/archive.js` | Archive pieces: image, label, position (`x`, `y`, `w` in %), parallax depth, rotation |
| `src/data/images.js` | Every placeholder image in one library |

**Using your own photos:** put files in `public/images/` and replace a value in
`src/data/images.js`, e.g. `hawaMahal: '/images/hampi-cover.jpg'`. Any value that
isn't an `unsplash:` id is used as-is, so full URLs work too.

The About portrait is `IMG.portraitDark`; the hero centre portrait is `IMG.portraitViolet`.

## Structure

```
src/
  App.jsx               routes, loader, cursor, nav, page transitions
  pages/Home.jsx        long-scroll homepage (5 sections)
  pages/Project.jsx     case-study template used by all six projects
  sections/             Hero, About, Works, Archive, Contact
  components/           Cursor, Nav, Loader, Transition (curtain + TLink), Img, Text reveals
  hooks/                useMouseParallax (layered cursor parallax), useLocalTime
  lib/                  gsap setup, Lenis, pointer store, theme (light/dark), scrollfx
  styles/               global.css (design tokens), sections.css, project.css
```

### Animation hooks (data attributes)

Add these to any element; `lib/scrollfx.js` animates them automatically.

- `data-depth="0.8"`: moves against the cursor (deeper = further)
- `data-speed="0.3"`: scroll parallax
- `data-mask="up|down|left|right"`: image wipe reveal
- `data-fade` / `data-stagger`: fade and rise on enter
- `data-zoom`: image scales down while scrolling past
- `data-theme="light|dark"`: page background transitions when the section is in view
- `data-cursor="view|drag|open"` + `data-cursor-text="…"`: custom cursor state

## Deploying

It's a single-page app, so the host must serve `index.html` for every route
(`/work/hampi` etc.). `vercel.json` (Vercel) and `public/_redirects` (Netlify)
are included for this.
