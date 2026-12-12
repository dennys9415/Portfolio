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
- No phone number, home location or dates on the page (they stay in the CV).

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
- **Facts: the company site wins, the CV fills the gaps.** Kira's CV (`~/Downloads/CV.pdf`, read 2026-12-12; not committed, not linked) is being updated by Kira; where it disagrees with the company site (e.g. site "40% lower infra cost" vs CV "~30% cost reduction"), use the **site's** numbers (Kira, 2026-12-12). Use the CV for everything the site doesn't cover (roles, client work under LCube, skills, education). Products: the site's four, not the CV's list.
- **Clients and employers are named** (Kira, 2026-12-12), Kaplan included. Results sit under the role or client they came from instead of a separate anonymous case list.
- **No availability details** (location, time zone, remote/on-site, work authorization): those live in the CV Kira sends. The hero keeps only "Available for contract work".
- **No dates in Experience** (also in the CV). Experience reads as role · org · one line, ordered current first; no "present/recent/earlier" labels, no timeline axis, so missing dates don't stand out.
- **Page order (single page, anchor nav):**
  1. **Hero** — photo in glowing frame; name; title from the CV: "DevOps · Cloud & Security Engineer (DevSecOps)" with "AWS & Azure · AI Automation" as the sub-line; status line "Available for contract work"; one-line summary; buttons: Contact me (primary), LinkedIn, GitHub.
  2. **What I do** — short summary (from the CV's professional summary: 5+ years, AWS & Azure, security remediation, cost optimization, 20–30+ production servers, healthcare & education platforms) + skill groups from the CV as chips: DevOps & Automation, Cloud, Security (DevSecOps), Monitoring, Programming, Networking, Databases & APIs, AI & Automation, Cloud cost / FinOps.
  3. **Experience** — from the CV, current first, role · org, no dates or locations, 2–4 bullets each with the CV's numbers:
   - Singularity Box — Founder & Lead Engineer (own company; products below).
   - LCube Studios — DevOps, Cloud & Security Engineer (Contractor): 20–30+ production servers; CI/CD with Jenkins/Docker; lower cloud costs through optimization (exact % from the site's cases where one applies); Grafana/Prometheus monitoring; AI workflows (OpenAI, Claude, Ollama, DeepSeek, n8n). Client work listed under it: **Kaplan** (security remediation, EOL server migration, Orca Security & Qualys audits), **Giving Gap** (Azure, RBAC, APIs/Zapier automation), **HeyBob** (AI iOS app for medical research), **AMA** (migration, Coolify, API, iOS app).
   - Slingshot — Systems Architecture & Security Engineer (Contractor): VoIP infrastructure, infrastructure & security audits, web scraping APIs in Python, audio-to-text app.
   - Crypto Repair — DevOps Engineer / Network Administrator: CI/CD, Docker automation, production infra, monitoring, security.
   - Skytechnosa — NOC/SOC Engineer: banking & corporate networks across Ecuador, 1,000+ network devices (Fortinet), VLAN/VPN.
   - CNT — Technical Support (optional, one line; builder may drop it if the list feels long).
  4. **Highlights** — 4 big numbers under the hero: 5+ years · 20–30+ production servers · 40% lower infra cost · 99.9% uptime (site numbers; 1,000+ network devices from the CV if it fits).
5. **Products** — own products built under Singularity Box (Orbit, Signalix, Sinapsis, GraphNova) linking to `thesingularitybox.com/projects/<slug>`.
  6. **Certifications** — the 7 from the CV (Microsoft DevOps Engineer Expert, Azure Administrator Associate, Azure Developer Associate, Azure Fundamentals; AWS Cloud Practitioner; Cisco CCNA; Fortinet NSE 1, 2, 3), names only, no dates.
7. **Education & languages** — Bachelor's in Electronic & Telecommunications Engineering, Universidad Politécnica Salesiana (Ecuador); Spanish (native), English (professional). One compact row.
  8. **Contact** — email `dennys@thesingularitybox.com`, LinkedIn, GitHub, Instagram (`singularity_box`), company site.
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
