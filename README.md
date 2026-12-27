# 0xPwnd — portfolio

**Personal site for 0xPwnd: an editorial, paper-and-ink portfolio for the tools I build.**

[![Live site](https://img.shields.io/badge/live-0xpwnd69--py.github.io-c2401f)](https://0xpwnd69-py.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript: 0 KB](https://img.shields.io/badge/JavaScript-0%20KB-2d7a4f)](#design-notes)
[![Dependencies: 0](https://img.shields.io/badge/dependencies-0-c2401f)](#design-notes)

> **Live:** https://0xpwnd69-py.github.io/

![0xPwnd portfolio home page](assets/site.png)

## What's here

A single long-form page with four parts:

- **Hero** — who I am, what I build, and a profile card with the avatar (printed in warm duotone).
- **Selected work** — two featured projects with screenshots, specs and links, followed by a ledger of three more.
- **About** — a short note on how I build, plus three working principles.
- **Elsewhere** — links to GitHub, all repositories and this site's source.

Featured projects:

| # | Project | What it is | Links |
|---|---|---|---|
| 01 | **0xKit** | 14-tool offline browser toolbox, zero dependencies | [Demo](https://0xpwnd69-py.github.io/0xkit/) · [Source](https://github.com/0xpwnd69-py/0xkit) |
| 02 | **hex8** | Dependency-free CHIP-8 emulator with a live debug panel | [Demo](https://0xpwnd69-py.github.io/hex8/) · [Source](https://github.com/0xpwnd69-py/hex8) |
| 03 | **warden** | Zero-dependency Python secret scanner for git repos and CI | [Source](https://github.com/0xpwnd69-py/warden) |
| 04 | **Nightwire** | Local web workstation for Android over wireless ADB | [Source](https://github.com/0xpwnd69-py/Nightwire) |
| 05 | **photto** | Single-file React photo and file manager (Nepali UI) | [Demo](https://0xpwnd69-py.github.io/photto/) · [Source](https://github.com/0xpwnd69-py/photto) |

## Design notes

- **Paper and ink, not neon.** Warm off-white paper (`#f2eee4`), dark ink (`#1b1914`), one muted vermilion accent (`#c2401f`) and a small green (`#2d7a4f`). No gradients, no glow, no glassmorphism.
- **Type does the work.** System serif for display and titles, system sans for copy, monospace for labels, metadata and numbering. No web fonts, no external requests.
- **Zero JavaScript.** Nothing to load, hydrate or block rendering — just HTML and CSS. Hover states and section anchors work without a script.
- **Print-like structure.** Hairline rules, numbered sections, plate captions on screenshots, a project ledger and a colophon footer.
- **Responsive and accessible.** Semantic landmarks, skip link, focus rings, alt text, reduced-motion support and a single-column layout on small screens.
- **Self-contained.** Every asset (avatar, screenshots, favicon) is local. No analytics, cookies or third-party requests.

## Run locally

No install, no build step:

```bash
git clone https://github.com/0xpwnd69-py/0xpwnd69-py.github.io
cd 0xpwnd69-py.github.io
python -m http.server 4180
# then open http://127.0.0.1:4180/
```

Or simply open `index.html` in a browser.

## Structure

```text
.
├── index.html          # the whole page
├── styles.css          # paper-and-ink design system and responsive layout
├── assets/
│   ├── avatar.png      # profile avatar, toned with CSS grayscale/sepia
│   ├── 0xkit.png       # 0xKit screenshot (Plate 01)
│   ├── hex8.png        # hex8 screenshot (Plate 02)
│   └── site.png        # this page, for the README
├── LICENSE
└── README.md
```

## Updating content

Everything is in `index.html`. Project entries are plain `<article class="feature">` blocks (featured) or `<li class="ledger-row">` rows (bench). To feature a new project, copy a feature block, update the title, copy, specs, links and screenshot in `assets/`, and keep the numbering in sequence.

Colours and type stacks live in the `:root` custom properties at the top of `styles.css`.

## Deployment

Hosted with GitHub Pages from `main` / root. Any static host works the same way — push the three files and `assets/` and you're done.

## License

MIT © [0xPwnd](https://github.com/0xpwnd69-py) — see [LICENSE](LICENSE).
