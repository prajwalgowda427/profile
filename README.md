# Prajwal S — Portfolio

A personal portfolio site for **Prajwal S**, Software Developer & IT Professional.
Built with React 18 (loaded from a CDN, no build step) and hand-written CSS.

## Highlights

- Animated hero with a typing role line, floating tech chips, and a gradient-framed photo
- Sticky glass navbar with scroll-spy, a pipeline-style scroll progress bar (one stage per section), and mobile menu
- Light / dark theme toggle (follows your OS theme until you pick one; remembered in `localStorage`)
- About section with an "editor window" intro card and career objective
- Skills grouped into Cloud & DevOps, Programming & Web, and Systems & Tools, with animated bars
- Experience timeline, featured project (ApexFlow) with an architecture diagram, and training cards
- Contact section with clickable email / phone tiles
- Scroll-reveal animations, cursor spotlight on cards, and `prefers-reduced-motion` support

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell, theme bootstrap, React CDN scripts |
| `styles.css` | All styling (dark + light themes, responsive layout) |
| `script.js` | All content (top of file) and React components |
| `pictures/photo.jpg` | Profile photo |
| `favicon.svg` | "PS" monogram favicon |
| `preview.html` | Single-file copy of the site (CSS + JS inlined) for quick sharing |
| `server.js` | Tiny Node static server for local preview |

## Run locally

Open `index.html` directly in a browser, or run the small Node server:

```bash
node server.js
# → http://127.0.0.1:8080
```

## Editing content

Almost everything you would want to change lives at the top of `script.js`:

- `PROFILE` — name, roles, email, phone, location, GitHub URL
- `ABOUT` — intro paragraphs, education, career objective, stats
- `SKILL_GROUPS` — skill categories and proficiency values
- `EXPERIENCE` — job titles, companies, dates, bullet points
- `FEATURED_PROJECT` / `PROJECTS` — project details and links
- `TRAINING` — courses and programs

> If you update `styles.css` or `script.js`, regenerate `preview.html` so the single-file copy stays in sync.
