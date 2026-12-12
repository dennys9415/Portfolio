# Dennys Cedeño — Portfolio

Personal portfolio for contract roles (Next.js 14 + Tailwind). Editorial layout (statement hero, story, numbered track record, proof, contact) in the Singularity Box palette: dark ground, cyan accents, scroll-linked word reveals. Earlier framed-portrait version: branch `redesign`. Live at https://dennys.thesingularitybox.com (Coolify builds branch `main-v2`).

## Run locally

```bash
docker compose up --build -d
```

Open **http://localhost:3100** (hot reload; the code is mounted as a volume). Stop: `docker compose down`.

## Content

All copy lives in `lib/content.js`; components in `components/` only lay it out. Facts follow the company site first and the CV second. The page never shows a phone number, home location, dates or a CV link (`tests/content.test.mjs` fails if one appears).

Portrait: `public/photo/dennys-transparent.png` (transparent PNG supplied by Dennys, resized with `sips -Z 900`). `scripts/cutout.swift` (Apple Vision, on-device) can cut out a new photo if needed.

## Checks

- `npm test` — content and photo tests (`node --test`).
- `npm run smoke -- http://localhost:3100` — Playwright at 390/768/1440 + reduced motion; fails on console errors; screenshots in `qa/`.
- `./scripts/build-check.sh` — clean production build in a Node 20 container.

## Previous version — v2 (terminal theme)
Captured 2026-12-12 from https://dennys.thesingularitybox.com.

| Desktop (hero) | Phone (hero) |
|---|---|
| ![Portfolio v2 desktop hero](docs/screenshots/v2-desktop-hero.jpg) | ![Portfolio v2 phone hero](docs/screenshots/v2-mobile-hero.jpg) |

<details><summary>Full page (desktop)</summary>

![Portfolio v2 full page](docs/screenshots/v2-desktop-full.jpg)

</details>
