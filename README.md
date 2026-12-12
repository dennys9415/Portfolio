# Dennys Cedeño — Portfolio (v2)

Personal portfolio with a **terminal / code** look (Next.js 14 + Tailwind). Live at https://dennys.thesingularitybox.com (Coolify builds branch `main-v2`).

## Run locally

```bash
docker compose up --build
```

Open **http://localhost:3100**. Hot reload is on (the code is mounted as a volume).

Stop: `docker compose down`

## Structure

```
app/            layout, global styles (terminal theme), favicon, page
components/     TerminalNav, Hero (typing), About, Skills, Experience,
                Projects, Certifications, Contact, Footer, SectionHeader
```

## Notes

- Terminal style: monospace, terminal green, console-like window, prompt and cursor.
- Single scrolling page; project detail pages can be added later.

## How this version looks — v2 (terminal theme)
Captured 2026-12-12 from https://dennys.thesingularitybox.com.

| Desktop (hero) | Phone (hero) |
|---|---|
| ![Portfolio v2 desktop hero](docs/screenshots/v2-desktop-hero.jpg) | ![Portfolio v2 phone hero](docs/screenshots/v2-mobile-hero.jpg) |

<details><summary>Full page (desktop)</summary>

![Portfolio v2 full page](docs/screenshots/v2-desktop-full.jpg)

</details>
