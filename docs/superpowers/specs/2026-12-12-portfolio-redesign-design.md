# Portfolio redesign — design

Date: 2026-12-12 · Repo: `dennys9415/Portfolio` · Work branch: `redesign` · Live: https://dennys.thesingularitybox.com (Coolify app `dennys-portfolio`, builds `main-v2`)

## Intent and why
Kira (Dennys Cedeño) applies to **contract roles on LinkedIn**. The person who opens the portfolio is a recruiter or hiring manager who clicked through from Kira's profile or application and has a minute or two to decide whether to reach out. The CV is sent separately, so the portfolio is the personal, credible "who is this engineer and what have they done" page, with one clear way to get in touch.

It should share the visual language of the new company site (v5, live on thesingularitybox.com: dark, cyan neon, cubes) so both feel like one brand, but read as a **personal portfolio**, not a company sales page.

## Goals
- In ~60 seconds a recruiter knows: who Kira is (photo, name, title), that Kira is **available for contracts**, what Kira does, where Kira has worked, proof (results with numbers, certifications), and how to contact.
- One primary action: **Contact me**. Secondary: LinkedIn, GitHub, Instagram, company site.
- Kira's headshot in the hero.
- Works and reads well on phones (recruiters often open LinkedIn links on mobile).
- Fast load.

## Non-goals
- No CV / resume download or printable resume (Kira sends the CV separately).
- No blog, no project detail pages (products link to the company's own project pages).
- No education section for now (data not available).

## Anti-goals (failure even if it works)
- Looks like the company sales page or pushes services/pricing.
- Heavy 3D or long animations that delay reading.
- Invented metrics, clients or claims — only facts already on the current portfolio, the company site or confirmed by Kira.
- Terminal gimmicks from v2 that hide content (typing effects, fake prompts).

## Constraints
- Next.js 14 (app router, JS) + Tailwind, as the repo already uses. Deployed by Coolify (nixpacks) from `main-v2`; must `next build` cleanly.
- All code, copy, comments and commits in English.
- Respect `prefers-reduced-motion`; accessible contrast, keyboard focus, alt text.
- Kira's photo source: `~/Downloads/photo.png` (1254×1254, white background, black blazer).

## Approaches considered
- **A. Rebuild this repo using the new site's building blocks (chosen by Kira).** Same repo and deploy; port the v5 tokens, fonts and a few components (Frame, Label, glowing portal frame from `main-v4`); reuse the portfolio's existing real content. Independent from the company site. Trade-off: shared components are copied, not shared.
- B. A `/dennys` route inside the company site, subdomain pointed there. Rejected: mixes personal and company, deploys coupled.
- C. Clone the whole company site and strip it. Rejected: drags heavy 3D (services stage, projects die) and lots of dead code.

## Decided
- **Audience:** contract recruiters / hiring managers from LinkedIn.
- **Style:** v5 look (black `#05070b`, navy, cyan `#8ef0f5`, glow `#c9fbfd`, muted `#8fa3ad`; General Sans headings, Inter body, JetBrains Mono labels) with the **main-v4 glowing portal frame** around the photo in the hero. Calmer than the company site.
- **Photo:** in the hero inside the glowing frame. Background removed so Kira sits on the dark ground; if the cut-out isn't clean (hair edges), use the original with a dark/cyan duotone treatment inside the frame instead.
- **No CV.**
- **Page order (single page, anchor nav):**
  1. **Hero** — photo in glowing frame; name; title (current: "DevOps, Network & AI Engineer"); status line "Available for contract work"; one-line summary; buttons: Contact me (primary), LinkedIn, GitHub.
  2. **What I do** — 4–5 short discipline lines (cloud & DevOps, networking, security, software & APIs, AI) + stack chips.
  3. **Experience** — the five roles from the current portfolio (Singularity Box, LCube Studios, Slingshot, Crypto Repair, Skytechnosa), newest first, role · org · period + one line each.
  4. **Selected work** — results with numbers (the company site's work cases: 40% lower infra cost, 99.9% uptime, 5x faster search, etc.) and own products (Orbit, Signalix, Sinapsis, GraphNova) linking to `thesingularitybox.com/projects/<slug>`.
  5. **Certifications** — the 7 from the company site (Microsoft ×4, Cisco CCNA, AWS CCP, Fortinet NSE 2), names only, no dates.
  6. **Contact** — email `dennys@thesingularitybox.com`, LinkedIn, GitHub, Instagram (`singularity_box`), company site.
- **Footer:** small fixed "© 2026 Dennys Cedeño" + scroll % overlay, like v5.

## Left to the builder
- Exact copy edits (keep facts; tighten wording; English).
- Background treatment: subtle and light (CSS/SVG starfield and static neon cube outlines are fine; no three.js scene). One small animated element is fine if it costs little.
- Whether Contact is a mailto block or reuses the company site's EmailJS form (same EmailJS account) — prefer the simplest that works.
- Component structure, file layout, section spacing, responsive details, nav behaviour (sticky header, transparent → solid like v5).
- Background removal tool for the photo (local, offline); commit only the processed web images (WebP/PNG, sized), not the original.
- Local preview in Docker on :3100 for Kira's review before release.

## Release (after Kira approves the preview)
Same pattern as the company site: tag the current live commit as a rollback point, merge `redesign` into `main-v2` with a normal (non-force) commit, let Coolify auto-deploy, verify live, then add v3 screenshots to the README.
