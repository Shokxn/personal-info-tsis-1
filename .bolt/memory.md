# Project memory

## Product intent & audience

- Static personal portfolio site for Ualikhan Shokan, CS/Software Engineering student at KBTU (Almaty); inspired by karpathy.ai and mihaileric.com minimalism.
- Audience: recruiters, peers, academic contacts; trilingual (EN/RU/KK) for Kazakh-speaking visitors.
- Target deployment: static hosting (InfinityFree htdocs) — no server-side logic; contact form is client-side validated only.
- Sections: hero, education, coursework, projects/skills, hobbies & plans, contact + privacy.

## Brand personality & voice

- Professional, concise, credible — developer-portfolio tone, not flashy marketing.
- Privacy-respectful framing: no tracking cookies; only language preference stored in localStorage.
- Honest self-presentation: only real links (https://github.com/Shokxn); no fake live URLs.

## Visual design & UX direction

- Light mode, dark-slate typography, crisp card borders, subtle hover animations, WCAG AA contrast.
- Karpathy-style restraint: generous whitespace, clean typography, section fade-in on scroll.
- Sticky top nav with EN | РУ | ҚАЗ switcher (works on desktop + mobile), mobile menu toggle, smooth scroll.
- Mobile-first responsive, tested down to 360px width.
- Kazakh Cyrillic rendering verified (Ә Ғ Қ Ң Ө Ұ Ү Һ І, incl. lowercase codepoints).

## Decisions, constraints & rationale

- Strict static stack: semantic HTML5 + Tailwind CDN + modular Vanilla JS (ES6+); no React/Vite/build steps, for direct upload to static hosting.
- File structure: index.html (UTF-8, dynamic `<html lang>`, SEO meta, ARIA), styles.css, translations.js, app.js, README.md, AGENTS.md.
- translations.js is a structured JSON object; 62 keys with full parity across EN/RU/KK. Text edits happen in translations.js, not HTML.
- app.js handles language switching + localStorage persistence, menu toggle, smooth scroll, form validation.
- Verification practices established: translation-key parity check across languages, script syntax checks, HTML nav/ARIA/file-reference resolution checks.
- Contact form: client-side validation with per-language messages, success feedback; no personal phone/address exposed.
- Pending placeholders from user's request: high school name/year left neutral; major confirmed as Information Systems.

## Open questions & assumptions

- High school name and graduation year still need to be filled in by the user.
- No backend for contact form — messages may need a future solution (mailto, third-party form service, or server when available).
- Project cards link only to GitHub; user may later add real repo/demo links.
- Dark mode not requested; assume light-only unless user asks.