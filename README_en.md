# leonid-tots-portfolio

Personal portfolio of Leonid Tots — Python Backend Developer.

**Live:** https://leonidtots.dev

---

## Stack

- **Next.js 16** (App Router, TypeScript strict)
- **React 19**
- **Tailwind CSS v4** (CSS-first config)
- **Geist** font (Vercel)

No UI libraries. No animation libraries. Everything is built from scratch.

---

## Features

**UX / Interaction**
- Custom CSS cursor — Apple-style arrow SVG, separate versions for light and dark theme, no JS lag
- Card glow effect — radial gradient follows the cursor in dark mode (CSS custom properties via `onMouseMove`)
- Shimmer sweep on card hover (CSS `::after` diagonal animation)
- Scroll-triggered section animations via `IntersectionObserver`
- Smooth snap-scroll terminal in `/lab` (`scroll-snap-type: y mandatory` + `scroll-smooth`)
- Interactive 404 page — terminal with command history, glitch animation on "404", scanline overlay
- Hidden cover letter page at `/cover-letter` — EN/RU, no links from the main site; share the URL directly with employers

**Internationalisation**
- EN / RU language switcher (React Context, no routing, no extra bundle)
- Language-aware CV button — opens the PDF resume in the current language from `public/cv/` (sources in `docs/cv/`)
- Language is stored in `localStorage` and read via `useSyncExternalStore` — no hydration mismatch; the `<html lang>` attribute updates on switch

**Portfolio section**
- "Projects / Competitions / Courses / Work experience" tabs following the ARIA tabs pattern: `role="tablist"`, `aria-selected`, roving `tabIndex`, ←/→ arrows, Home/End
- Data (projects, competitions, experience, skills) is separated from components — `src/data/`; bilingual texts live in `translations.ts`
- AI tool experience is formatted per language rules via `Intl.PluralRules` ("1.5 yrs" / «1,5 года»)
- Each portfolio tab shows up to 5 cards on the home page; the rest are on an `/all-…` page that the build creates by itself (`src/app/[archive]`)
- Competition and course certificates are stored in `public/certificates/`
- An olympiad card opens a dialog covering 70% of the screen with a live link graph: olympiads and projects connected through shared technologies, the opened olympiad in the centre. The layout is a hand-written force simulation (`lib/forceLayout.ts`: node repulsion, link springs, cooling), no d3; nodes can be dragged, hovering highlights neighbours; with `prefers-reduced-motion` the graph is laid out at once without animation
- Modal preview: animations are MP4 instead of GIF (3–17× smaller), a first-frame poster shows instantly
- Posters and images are cached while the page is idle (`requestIdleCallback`), so the modal opens without waiting
- `media.position` field on images for custom `object-position` (e.g. align left for wide screenshots)
- Body scroll locked when modal is open — `position: fixed` technique for iOS Safari compatibility
- Per-project links: GitHub, live site, press coverage
- Keyboard accessible (Escape to close, Enter/Space to open); focus moves into the modal and returns to the card on close
- Mobile layout: title + badge stack above buttons on narrow screens

**Theme**
- Light / dark with `localStorage` persistence and zero flash on load
- Inline `<head>` script applies the saved class before first paint
- `suppressHydrationWarning` on `<html>` prevents React mismatch

**Contact**
- Link cards: Email, Telegram, GitHub

**SEO / Meta**
- Russian-first title and description (`lang="ru"`)
- OG image and favicon are static files in `public/`
- JSON-LD structured data (Person schema)
- Canonical URL, robots meta, Open Graph, Twitter card
- `public/sitemap.xml` and `robots.txt` — only the main page is indexed; `/lab` is noindex, `/cover-letter` is disallowed
- Lighthouse (mobile): **93 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO)

**Accessibility**
- Skip-to-content link
- `aria-label` on all icon buttons
- `aria-modal` / `role="dialog"` on project and olympiad modals
- Color contrast ≥ 4.5:1 in both themes

---

## Project structure

```
src/
├── app/
│   ├── (portfolio)/            # Pages with Navbar (route group)
│   │   ├── layout.tsx          # Navbar + main-content wrapper
│   │   ├── page.tsx            # Hero, About, Skills, Portfolio, Contact, Footer
│   │   └── cover-letter/
│   │       └── page.tsx        # Hidden cover letter page (EN/RU)
│   ├── lab/
│   │   └── page.tsx            # /lab — terminal experience (noindex)
│   ├── not-found.tsx           # Interactive 404 terminal page
│   ├── layout.tsx              # Root layout: fonts, theme script, SEO, providers
│   └── globals.css             # Tailwind, keyframes, cursor, glow, shimmer
├── components/
│   ├── Navbar.tsx              # Fixed nav with IntersectionObserver active section
│   ├── AnimateOnScroll.tsx     # Reusable fadeUp wrapper
│   ├── MiddleClickScroll.tsx   # Middle-click autoscroll with custom cursors
│   ├── sections/
│   │   ├── Hero.tsx            # Name, role, CTA buttons, language-aware CV
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Portfolio.tsx       # Tabbed section: projects / competitions / courses / experience
│   │   └── Contact.tsx         # Contact cards
│   ├── portfolio/              # Tab contents and shared pieces
│   │   ├── ProjectList.tsx     # Project cards + modal trigger
│   │   ├── Modal.tsx           # Shared modal shell: backdrop, Escape, focus, scroll lock
│   │   ├── ProjectModal.tsx    # Project modal
│   │   ├── OlympiadModal.tsx   # Olympiad modal with the link graph
│   │   ├── ForceGraph.tsx      # Interactive graph (SVG, draggable nodes)
│   │   ├── ProjectMedia.tsx    # Video with poster or image
│   │   ├── OlympiadList.tsx    # Competitions tab
│   │   ├── ArchiveLink.tsx     # "All …" link: shows up once a tab has more than 5 entries
│   │   ├── ArchivePage.tsx     # Page with the full list of a tab
│   │   ├── CourseList.tsx      # Courses tab
│   │   ├── ExperienceList.tsx  # Work experience tab
│   │   ├── EntryCard.tsx       # Competition / job card
│   │   ├── Card.tsx            # Card shell (glow, shimmer, keyboard)
│   │   ├── ExternalLinks.tsx   # External link buttons with translated labels
│   │   ├── TagList.tsx
│   │   └── PlaceBadge.tsx
│   └── lab/
│       └── Terminal.tsx        # 6-screen snap-scroll terminal with typing animation
├── hooks/
│   └── usePreloadPreviews.ts   # Background preloading of project previews
├── data/
│   ├── portfolio.ts            # Projects, competitions, courses, experience: links, tags, media
│   └── skills.ts               # Skill groups, AI tool experience
├── contexts/
│   ├── LanguageContext.tsx     # lang, toggle, tr()
│   └── ThemeContext.tsx
└── lib/
    ├── archive.ts              # Addresses of the full lists and entry previews
    ├── duration.ts             # Experience length formatting ("1.5 yrs" / «1,5 года»)
    ├── forceLayout.ts          # Dependency-free force-directed layout
    ├── graph.ts                # Portfolio graph: olympiads, projects, technologies
    └── translations.ts         # All UI strings for EN and RU
```

---

## Public assets

```
public/
├── cv/                         # PDF resumes (RU / EN)
├── olympiads/                  # Competition previews for the full list
├── certificates/               # Competition and course certificates
└── projects/
    ├── tramplin.mp4 / .webp    # AI career platform video preview + poster
    ├── epidemic.mp4 / .webp    # Disease spread simulation video preview + poster
    ├── solar_system.mp4 / .webp # Solar system visualization video preview + poster
    ├── fractals.webp           # Fractal simulator preview
    ├── weather.webp            # Weather by Country HTML report screenshot
    ├── aqa.webp                # Screenshot from the Uchi.ru widget tests
    ├── tg-bot.webp             # Telegram bot welcome image
    ├── integrals.png           # Computational mathematics preview
    └── mp3.svg                 # MP3 metadata editor preview (vector)
```

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Technical notes

**Theme without flash** — an inline `<script>` in `<head>` runs a one-liner synchronously in `<head>` before React hydrates. It reads `localStorage` and adds `class="dark"` to `<html>` if needed. `suppressHydrationWarning` prevents React mismatch on the `<html>` node.

**Route groups** — the `(portfolio)` group adds `Navbar` only to main-page routes. `/lab` sits outside the group and renders without any chrome.

**Custom cursor** — a data-URI SVG set via CSS `cursor: url(...)`. No JavaScript involved, no lag. `cursor: inherit` on all interactive elements (including `input`, `textarea`, `select`) keeps the arrow consistent instead of showing the browser's pointer hand.

**Card glow** — `onMouseMove` writes `--mouse-x` / `--mouse-y` CSS custom properties on the card element. A `::before` pseudo-element uses `radial-gradient` centered at those coordinates. Active only in dark mode via `:where(.dark) .card-glow::before`.

**Body scroll lock** — when the project modal opens, `document.body.style.position = "fixed"` + `top: -${scrollY}px` is applied. Plain `overflow: hidden` is not enough on iOS Safari — `position: fixed` is the only reliable method. The saved `scrollY` is restored on close to prevent the page jumping to the top.

**Modal image position** — an image can set an optional `media.position` string (e.g. `"left center"`). It is passed to `<Image style={{ objectPosition }}>` so wide screenshots can be cropped from the correct edge instead of always centering.

**Terminal /lab** — `IntersectionObserver` with `threshold: 0.6` triggers a `setInterval` typewriter per screen. Output lines appear with staggered `animation-delay`. The scroll container uses `scroll-snap-type: y mandatory` so each section snaps into view. Six screens total: `whoami`, `cat stack.json`, `git log`, `cat contact`, `cat readme.md`, `uptime`.

**Modal media** — `media` is a discriminated union: `{ type: "image" }` or `{ type: "video", poster }`, so TypeScript won't allow a video without a poster. Videos are `<video autoPlay loop muted playsInline>` (behaves like a GIF), MP4 with `+faststart` so playback starts before the full download. Images show an `animate-pulse` placeholder until `onLoad`.

**404 page** — `not-found.tsx` is a client component that renders a fake interactive terminal. Supports a set of commands (`help`, `ls`, `pwd`, `whoami`, `git blame`, `man lost`, etc.) with `↑ / ↓` command history. `cd /` and `exit` redirect to the homepage after 700 ms. A CSS glitch animation fires on the "404" heading every ~5 seconds.

**Performance** — `browserslist` in `package.json` targets Chrome/Edge 92+, Firefox 90+, Safari 15.4+. This tells Next.js/SWC not to emit polyfills for `Array.prototype.at`, `.flat`, `.flatMap`, `Object.fromEntries`, saving ~14 KiB of unnecessary JavaScript.

---

## License

The code is available under the [MIT](LICENSE) license. Photos, scans of awards, resumes and texts about the author are not covered by it: © 2026 Leonid Tots, all rights reserved. See [CONTENT-RIGHTS.md](CONTENT-RIGHTS.md) for details.
