# AGENTS.md — AI Agent Rules

This document defines the conventions and acceptance criteria for AI agents modifying this project.

## Project Type

Static personal portfolio. **No frameworks, no build step, no package manager.** Files must remain directly deployable to any static host (e.g. InfinityFree `htdocs`) as-is.

## Tech Stack (strict)

- Semantic HTML5 — single page `index.html`, UTF-8 charset
- Tailwind CSS via CDN script tag only
- Vanilla JavaScript (ES6+), no modules bundler, no dependencies
- Google Fonts: Inter (UI), JetBrains Mono (optional accents)

**Forbidden:** React, Vue, any framework, npm/Vite/Webpack, server-side code, external CSS frameworks beyond Tailwind CDN.

## File Structure

```
index.html        markup only; text content applied via data-i18n keys
styles.css        custom styles only; Tailwind covers layout utilities
translations.js   single global TRANSLATIONS object: { en, ru, kk }
app.js            single IIFE: i18n, language persistence, menu, form validation
```

Do not add new files unless a section is added to the site. Do not split these files.

## Coding Conventions

### Translations

- 100% of user-visible strings come from `TRANSLATIONS` in `translations.js`, referenced by `data-i18n="key"` (textContent) or `data-i18n-placeholder="key"` (placeholder attribute).
- Every key present in `en` MUST exist in `ru` and `kk`. A missing key is a bug.
- Kazakh text must render correct Cyrillic (Ә Ғ Қ Ң Ө Ұ Ү Һ І). Never transliterate.
- Translated strings must not embed HTML; textContent only (prevents XSS).

### JavaScript

- `app.js` is wrapped in an IIFE with `'use strict'`. No globals beyond `TRANSLATIONS` (which lives in `translations.js`).
- Language code flow: read `localStorage` → fall back to `navigator.language` → default `'en'`. Guard all `localStorage` access in try/catch (private mode throws).
- On language change: update all `[data-i18n]` / `[data-i18n-placeholder]` nodes, set `<html lang>`, update `<title>`, toggle `.active` + `aria-pressed` on `.lang-btn` buttons, persist to `localStorage`.
- Form validation is client-side only, never transmits data. Errors are per-field, localized, announced via `role="alert"`; success via an `aria-live` region.
- No `innerHTML` with dynamic data anywhere.

### HTML

- Keep semantic landmarks: `header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`.
- Every interactive element needs a visible focus style and accessible name.
- Sections that anchor-link from the nav get `scroll-mt-20` so the sticky header doesn't cover headings.
- No fake external links. Only real link allowed: `https://github.com/Shokxn`.

### Design

- Light mode, slate palette, restrained hover transitions. High contrast (WCAG AA minimum: 4.5:1 body text).
- Respect `prefers-reduced-motion` (see `styles.css`).
- Mobile-first; must be usable at 360 px viewport width.

## Acceptance Criteria

An agent's change is complete only when ALL of the following hold:

1. `index.html` opens directly in a browser from the file system and renders fully (CDN Tailwind and fonts load; everything else is local).
2. Switching EN / РУ / ҚАЗ in the nav translates **every** visible string instantly, with no page reload, and updates `<html lang>`.
3. After reload, the site comes back in the previously chosen language (localStorage).
4. The mobile menu opens/closes, closes on link click and on Escape, and `aria-expanded` stays in sync.
5. Submitting the empty form shows localized errors under each field; a valid form shows the localized success message and clears the form.
6. No console errors; no mixed content; no requests to non-existent local files.
7. All three languages in `translations.js` contain identical key sets (verify by diffing keys).
8. Layout holds at 360 px, 768 px, and 1440 px widths.
