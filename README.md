# FlowState — Premium Home Page

A one-page marketing site for FlowState, a deep-work focus timer.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

Static output is written to `dist/` and can be deployed to any static host
(Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Structure

```
src/
  components/
    Header.jsx          nav, theme toggle, mobile menu
    Hero.jsx             value prop + the FlowRing (a real 25-min timer)
    ProductShowcase.jsx  interactive mock dashboard (#product)
    Features.jsx         scroll-reveal feature cards (#method)
    Pricing.jsx           honest beta pricing (#pricing)
    EasterEgg.jsx        footer + hover secret + Konami code easter egg
  hooks/
    useTheme.js          dark mode (class strategy, respects system pref)
    useKonami.js         listens for ↑ ↑ ↓ ↓ ← → ← → B A
  App.jsx
  index.css
```

## Notes

- Dark mode toggles the `dark` class on `<html>` and persists to
  `localStorage`; it also respects `prefers-color-scheme` on first visit.
- Try the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) anywhere on the page — the
  footer hints at it if you hover the small dot next to the copyright line.
- No fake testimonials, logos, or inflated user counts anywhere in the copy.
