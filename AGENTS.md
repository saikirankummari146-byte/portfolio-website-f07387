# AGENTS.md

## What this is
A single-page static portfolio for Saikiran Kummari (Cloud & Infrastructure Engineer). It targets both recruiters and freelance clients. It has no framework, build step or package.json. Netlify publishes `public/` as-is (see `netlify.toml`).

## Layout
- `public/index.html`: the whole site. Sections: hero, audience brief, work (`#work`), services (`#services`), experience (`#experience`), skills (`#skills`), contact (`#contact`).
- `public/assets/css/styles.css`: all styles. Design tokens are CSS variables in `:root`: deep green-black ink, warm paper text and an amber accent. Fonts are Bricolage Grotesque (display), Instrument Sans (body) and IBM Plex Mono (labels).
- `public/assets/js/main.js`: vanilla JS in one IIFE. It handles the audience switch, typed console line, scroll spy and reveal, work filters and accordion, copying the email, form validation and AJAX submit.
- `public/assets/docs/Saikiran_Kummari_Portfolio.pdf`: the downloadable CV, supplied by the owner.
- `public/thank-you.html`, `public/404.html`: simple pages that reuse `.simple` styles.

## Non-obvious decisions
- **Audience mode** lives on `<html data-audience="recruiter|client">`. CSS hides `[data-show]` elements that don't match. An inline script in `<head>` sets the mode before first paint from `?for=` (`recruiter|hire|client|freelance|fiverr`) or `localStorage["sk-audience"]`, so the page doesn't flicker. Keep that script inline.
- **Netlify Forms**: the `contact` form is in the static HTML, so it's detected at deploy. JS posts URL-encoded data to `/`. Without JS, it falls back to a normal POST with `action="/thank-you"`. The honeypot field is `bot-field`. Form detection was enabled through the platform feature marker in `.netlify/features/`, which must stay in place. If you change field names, the stored submissions schema changes too.
- Work entries are drawn only from the owner's real experience in the CV. Don't invent metrics, clients or projects. Ask the owner for real ones.
- Accordion bodies use the `grid-template-rows: 0fr → 1fr` technique, so each `.case__body` must contain exactly one `.case__inner` child.
- Scroll-reveal adds `.sr` and later removes it, so hover transforms on cards keep working.

## Conventions
- Keep it dependency-free and accessible: semantic HTML, `aria-pressed` and `aria-expanded` on toggles, visible focus styles, and `prefers-reduced-motion` respected.
- Don't use emojis in UI copy. Use mono uppercase labels such as `01 / selected work` for section eyebrows.
