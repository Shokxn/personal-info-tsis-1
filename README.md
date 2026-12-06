# Personal Portfolio — Ualikhan Shokan

A clean, minimalist personal portfolio website for Ualikhan Shokan, Computer Science / Software Engineering student at KBTU (Almaty). Inspired by karpathy.ai and mihaileric.com.

Built with **zero frameworks**: plain semantic HTML5, Tailwind CSS via CDN, and vanilla ES6+ JavaScript. Upload the files to any static host (e.g. InfinityFree `htdocs`) and it just works.

## Features

- **Trilingual UI** — English, Russian, and Kazakh (full Cyrillic support incl. Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І), switchable in the sticky nav without page reload.
- **Persistence** — chosen language is saved in `localStorage` and restored on the next visit. Nothing else is stored; no cookies, no tracking.
- **Accessibility** — skip link, ARIA labels, `aria-pressed` on language buttons, live-region form feedback, visible focus states, `prefers-reduced-motion` respected.
- **Responsive** — mobile-first layout tested down to 360 px; collapsible mobile menu with Escape-to-close.
- **Client-side form validation** — name/email/message checked in the browser with localized error messages and clear success feedback.

## File structure

```
.
├── index.html        # Single-page site: hero, education, coursework, projects, beyond code, contact
├── styles.css        # Custom animations, language-switcher styling, form states, reveal-on-scroll
├── translations.js   # TRANSLATIONS object: complete en / ru / kk dictionaries
├── app.js            # Language switcher, localStorage, mobile menu, smooth scroll, form validation
├── README.md
└── AGENTS.md         # AI agent rules, coding conventions, acceptance criteria
```

## Deployment (InfinityFree or any static host)

1. Log in to your hosting control panel and open **File Manager** (or connect via FTP).
2. Navigate to the `htdocs` folder of your domain/subdomain.
3. Upload **all files from this project** (`index.html`, `styles.css`, `translations.js`, `app.js`) — keep them in the same folder, no subdirectories needed.
4. Visit your domain. Done — no build step, no server-side code.

### Deployment (GitHub Pages alternative)

1. Push these files to a repository.
2. In repo **Settings → Pages**, select the branch (e.g. `main`) and root (`/`) folder.
3. The site is served at `https://<username>.github.io/<repo>/`.

## Editing content

- All visible text lives in **`translations.js`** under the `en`, `ru`, and `kk` keys. Edit there — the HTML references strings by `data-i18n` attributes, so content changes never touch markup.
- To add a new translated element: give it `data-i18n="myKey"` (or `data-i18n-placeholder="myKey"` for placeholder text) and add `myKey` to all three language objects.

## Privacy

No tracking cookies, no analytics. Only the interface language preference is stored in the browser's `localStorage`. The contact form is validated entirely client-side and does not transmit data anywhere.
