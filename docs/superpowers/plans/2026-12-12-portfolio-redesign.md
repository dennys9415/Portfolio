# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Kira's one-page portfolio (dennys.thesingularitybox.com) in the v5 Singularity Box look, aimed at contract recruiters arriving from LinkedIn, with Kira's photo in a glowing frame.

**Architecture:** Same repo and Next.js 14 app; the terminal-theme components are replaced. All copy lives in one data module (`lib/content.js`) that the section components only lay out. Visual building blocks (tokens, fonts, Frame/Label, glowing Portal, Starfield) are copied from the company site worktree `../Company/singularity-protos/slx`. No three.js. Checks: a `node --test` content test (facts and anti-goals) and a Playwright smoke script against the dev server.

**Tech Stack:** Next.js 14.2 (app router, JS), Tailwind 3.4, lucide-react, next/font (Inter, JetBrains Mono) + local General Sans, Playwright (dev only), Swift + Apple Vision for the photo cut-out (macOS, offline).

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-redesign-design.md`

## Global Constraints

- All code, copy, comments and commits in English.
- Facts: the company site wins, the CV fills the gaps. Never invent numbers, clients or claims.
- No CV/resume download, no phone number, no home location, no dates, no time zone / remote / work-authorization line anywhere on the page.
- Hero status line is exactly: `Available for contract work`.
- Title: `DevOps · Cloud & Security Engineer (DevSecOps)`; sub-line: `AWS & Azure · AI Automation`.
- Clients and employers named (Kaplan included).
- Products: Orbit, Signalix, Sinapsis, GraphNova, each linking to `https://www.thesingularitybox.com/projects/<slug>`.
- Palette: black `#05070b`, navy `#0a1622`, cyan `#8ef0f5`, glow `#c9fbfd`, muted `#8fa3ad`, hairline `#ffffff1a`. Fonts: General Sans (headings), Inter (body), JetBrains Mono (labels).
- No three.js / WebGL. Respect `prefers-reduced-motion` (nothing animates).
- Must pass `next build` (Coolify nixpacks builds `main-v2`). Work happens on branch `redesign`; nothing is merged to `main-v2` in this plan.
- Commit only processed photo files (sized WebP/PNG), never the original `~/Downloads/photo.png` or the CV.

## Review Focus

1. **Phone width (390px):** hero photo, title and buttons stack without horizontal scroll; the frame never overflows the viewport → smoke check `no horizontal overflow` at 390 (Task 5).
2. **Anchor nav lands under the fixed header:** clicking a nav link leaves the section heading visible, not hidden behind the header → smoke check section top ≥ header height after click (Task 4).
3. **Photo fails to load or is slow:** the frame keeps its size and the alt text names Kira; layout doesn't jump → `next/image` with fixed width/height + smoke check `hero img has alt containing "Dennys"` (Task 5).
4. **Keyboard users:** every nav link, button and external link is reachable by Tab and shows a visible focus ring → smoke check that the first Tab focuses the skip link / first nav link with a non-`none` outline (Task 4).
5. **Reduced motion:** with `prefers-reduced-motion: reduce` everything is visible immediately (no element stuck at opacity 0) → smoke run with `reducedMotion: 'reduce'` asserting every `[data-section]` is visible (Task 8).

---

### Task 1: Foundation — tokens, fonts, layout, test harness

**Files:**
- Modify: `tailwind.config.js` (replace `term`/`green` palette with the `sb` palette above; `fontFamily.display/mono/sans`; `future.hoverOnlyWhenSupported: true`)
- Modify: `app/layout.js` (Inter `--font-inter`, JetBrains Mono `--font-mono`, local General Sans `--font-display`; metadata title `Dennys Cedeño — DevOps · Cloud & Security Engineer`, description from the hero summary; `<html lang="en">`; body `bg-sb-black text-white font-sans antialiased`)
- Create: `app/fonts/GeneralSans-Medium.woff2`, `app/fonts/GeneralSans-Semibold.woff2`, `app/fonts/LICENSE.txt` (copy from `../Company/singularity-protos/slx/app/fonts/`)
- Modify: `app/globals.css` (remove terminal utilities `win`, `cmd-green`, scanlines etc.; keep Tailwind layers; `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)`; `fade-up` keyframes + `animate-fade-up` disabled under reduced motion)
- Create: `components/ui/Frame.js` (copy `Frame`, `Label`, `MonoLink` from slx `components/slx/Frame.js`), `components/ui/Portal.js` (copy slx `components/contact/Portal.js`), `components/ui/Starfield.js` (copy slx `components/work/Starfield.js`)
- Modify: `package.json` (devDependency `@playwright/test` same version as slx; scripts `"test": "node --test tests/"`, `"smoke": "node scripts/smoke.mjs"`)
- Create: `scripts/smoke.mjs`, `tests/` (empty dir placeholder via first test in Task 2)

**Interfaces:**
- Produces: Tailwind classes `bg-sb-black`, `text-sb-cyan`, `text-sb-glow`, `text-sb-muted`, `border-sb-line`, `bg-sb-navy`, `font-display`, `font-mono`; components `Frame({as, className, children})`, `Label({children, className})`, `MonoLink({href, children, className})`, `Portal({className, children})`, `Starfield()`.
- Produces: `scripts/smoke.mjs` usage `npm run smoke [-- http://localhost:3100]`, structure copied from slx `scripts/smoke.mjs` (viewports 390/768/1440, `check(label, ok, detail)`, fails on any console error, writes `qa/portfolio-<width>.png`). Later tasks append checks to its `perViewport` array.

- [ ] **Step 1:** Write `scripts/smoke.mjs` with one check: `[vp] exactly one h1` and `[vp] no console errors`.
- [ ] **Step 2:** Start the dev server (`docker compose up --build -d`, http://localhost:3100) and run `npm run smoke -- http://localhost:3100`. Expected: PASS for h1 (old page has one) — this proves the harness runs.
- [ ] **Step 3:** Apply the tokens, fonts, layout and globals changes; copy the four UI components. Temporarily render `app/page.js` as `<main><h1 className="font-display">Dennys Cedeño</h1></main>` (old components untouched until Task 8).
- [ ] **Step 4:** `npm run smoke` → PASS, no console errors; `docker run` clean `next build` (see Task 8 command) → `Compiled successfully`.
- [ ] **Step 5:** Commit `feat: v5 tokens, fonts and UI building blocks`.

### Task 2: Content module

**Files:**
- Create: `lib/content.js`
- Test: `tests/content.test.mjs`

**Interfaces:**
- Produces (all named exports, plain data):
  - `person = { name: "Dennys Cedeño", title, subtitle, status: "Available for contract work", summary, photo: { src, alt }, email: "dennys@thesingularitybox.com" }`
  - `links = [{ label, href, icon }]` for LinkedIn `https://www.linkedin.com/in/dcedenor/`, GitHub `https://github.com/dennys9415`, Instagram `https://www.instagram.com/singularity_box/`, Singularity Box `https://www.thesingularitybox.com` (`icon` = lucide name string: `Linkedin`, `Github`, `Instagram`, `Globe`)
  - `highlights = [{ value, label }]` — exactly: `5+` years of experience · `20–30+` production servers · `40%` lower infra cost · `99.9%` uptime (optional fifth: `1,000+` network devices)
  - `skills = [{ group, items: string[] }]` — the CV's groups (DevOps & Automation, Cloud Platforms, Security (DevSecOps), Monitoring & Observability, Programming & Scripting, Networking, Databases & APIs, AI & Automation, Cloud Cost / FinOps) with the CV's items
  - `experience = [{ org, role, points: string[], clients?: [{ name, points: string[] }] }]` — order and roles exactly as the spec's Experience list (Singularity Box, LCube Studios with clients Kaplan / Giving Gap / HeyBob / AMA, Slingshot, Crypto Repair, Skytechnosa, CNT); points from the spec, first person where a verb is needed
  - `products = [{ slug, name, label, line, href }]` — copy `name/label/line` from slx `lib/home.js` `products`; `href = "https://www.thesingularitybox.com/projects/" + slug`
  - `certifications = [{ issuer, name }]` — 7 entries from the spec
  - `education = { degree: "Bachelor's in Electronic & Telecommunications Engineering", school: "Universidad Politécnica Salesiana, Ecuador" }`, `languages = ["Spanish: native", "English: professional"]`
  - `nav = [{ label, href }]` — `#work` Experience, `#products` Products, `#certifications` Certifications, `#contact` Contact

- [ ] **Step 1: Write the failing test** `tests/content.test.mjs` (node:test + assert):
  - `person.status === "Available for contract work"`; `person.title === "DevOps · Cloud & Security Engineer (DevSecOps)"`
  - `certifications.length === 7`; `products.map(p => p.slug)` deep-equals `["orbit","signalix","sinapsis","graphnova"]` and every `href` starts with `https://www.thesingularitybox.com/projects/`
  - `experience[0].org === "Singularity Box"`; `experience.find(e => e.org === "LCube Studios").clients.map(c => c.name)` includes `"Kaplan"`
  - `highlights.map(h => h.value)` includes `"40%"` and `"99.9%"` and does not include `"30%"`
  - anti-goals over `JSON.stringify` of every export: no match for `/\+1 ?\(?\d{3}/` (phone), `/\b(19|20)\d{2}\s*[–-]\s*(present|\d{4})/i` (date ranges), `/Queens|Manhattan|Guayaquil/` (locations), `/resume|curriculum|\bCV\b/i`
- [ ] **Step 2:** `npm test` → FAIL (module missing).
- [ ] **Step 3:** Write `lib/content.js` with the exports above.
- [ ] **Step 4:** `npm test` → all PASS.
- [ ] **Step 5:** Commit `feat: portfolio content module`.

### Task 3: Photo cut-out

**Files:**
- Create: `scripts/cutout.swift` (CLI: `swift scripts/cutout.swift <in.png> <out.png>`; Apple Vision `VNGenerateForegroundInstanceMaskRequest` → masked RGBA PNG, square, transparent background)
- Create: `public/photo/dennys-cutout.png` (≤ 900px, alpha), `public/photo/dennys-duotone.jpg` (fallback: original tinted dark/cyan via the same script with `--duotone`, or `sips`)
- Test: `tests/photo.test.mjs`

**Interfaces:**
- Produces: `person.photo.src` in `lib/content.js` set to `/photo/dennys-cutout.png` (or `/photo/dennys-duotone.jpg` if Step 4 judges the cut-out unclean); `person.photo.alt = "Portrait of Dennys Cedeño"`.

- [ ] **Step 1: Write the failing test** `tests/photo.test.mjs`: reads `public/photo/dennys-cutout.png` PNG header (IHDR) and asserts colour type 6 (RGBA) and width ≤ 900; asserts `person.photo.src` file exists under `public/`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Write `scripts/cutout.swift`; run it on `~/Downloads/photo.png`; resize with `sips -Z 900`.
- [ ] **Step 4:** Look at the result over `#05070b` (render a 1-line HTML or Playwright screenshot). Hair edges clean → use cut-out; otherwise produce the duotone and point `person.photo.src` at it. Note the choice in the commit message.
- [ ] **Step 5:** `npm test` → PASS. Commit `feat: processed portrait (Vision cut-out)`.

### Task 4: Page shell — header, sections, footer

**Files:**
- Create: `components/Header.js` (client; fixed; transparent at top, solid `bg-sb-black` + `border-sb-line` after 40px scroll; logo text "Dennys Cedeño"; desktop anchor nav from `nav`; "Contact me" button → `#contact`; mobile Menu toggle like slx `HomeHeader`; skip link "Skip to content" → `#top`)
- Create: `components/ScrollFooter.js` (copy slx `HomeFooter`; text `© 2026 Dennys Cedeño` bottom-left lg+, scroll % bottom-right)
- Create: `components/Section.js` (`Section({ id, label, title, children })` → `<section id data-section={id} className="scroll-mt-24 ...">` with `Label` + h2)
- Modify: `app/page.js` (Header, `<main id="top">` with `Starfield` behind, sections in spec order with ids `hero, highlights, about, work, products, certifications, education, contact`, ScrollFooter)
- Modify: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `nav`, `person` (Task 2); `Frame`, `Label`, `Starfield` (Task 1).
- Produces: `Section` component; section ids above (Tasks 5–7 fill the bodies).

- [ ] **Step 1:** Add smoke checks: `[vp] sections in order` (`[data-section]` ids deep-equal the list above); `[1440] nav click lands below header` (click `#work` link, wait 800ms, `document.querySelector('#work h2').getBoundingClientRect().top >= header height`); `[1440] first Tab focuses a visible link` (outline-style ≠ `none`).
- [ ] **Step 2:** `npm run smoke` → FAIL.
- [ ] **Step 3:** Build Header, ScrollFooter, Section and the page skeleton (empty bodies with headings).
- [ ] **Step 4:** `npm run smoke` → PASS.
- [ ] **Step 5:** Commit `feat: page shell, header and footer`.

### Task 5: Hero and highlights

**Files:**
- Create: `components/Hero.js`, `components/Highlights.js`
- Modify: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `person`, `links`, `highlights` (Task 2); `Portal` (Task 1); photo (Task 3).

Layout: desktop two columns — left: `Label` "Portfolio", h1 name, title, sub-line, status pill (cyan dot + text), summary, buttons (primary "Contact me" → `#contact`, glow fill like slx CTA; secondary icon links LinkedIn/GitHub); right: `Portal` (size ~420px) with `next/image` photo (`width={900} height={900}`, `priority`). Phone: photo first (max 300px), text below. Highlights: 4 (or 5) big numbers in a hairline grid (`font-display` value in cyan, mono uppercase label), 2 columns on phone, 4–5 on desktop.

- [ ] **Step 1:** Add smoke checks: `[vp] h1 contains "Dennys Cedeño"`; `[vp] status says "Available for contract work"`; `[vp] hero img alt contains "Dennys"`; `[vp] Contact me links to #contact`; `[vp] highlights show 40% and 99.9%`; `[390] no horizontal overflow` (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] **Step 2:** `npm run smoke` → FAIL.
- [ ] **Step 3:** Implement Hero and Highlights.
- [ ] **Step 4:** `npm run smoke` → PASS; look at `qa/portfolio-390.png` and `-1440.png`.
- [ ] **Step 5:** Commit `feat: hero with framed portrait and highlights`.

### Task 6: What I do and Experience

**Files:**
- Create: `components/About.js` (summary paragraph + skill groups as hairline chips, group name in mono label), `components/Experience.js` (one hairline row per org: org (display), role (mono muted), bullet points; LCube's `clients` rendered as a nested list "Client work" with client name in cyan + points)
- Modify: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `person.summary`, `skills`, `experience` (Task 2); `Section` (Task 4).

- [ ] **Step 1:** Smoke checks: `[vp] experience lists 6 orgs in order` (text of `[data-org]` deep-equals content order); `[vp] Kaplan appears under LCube` (`[data-org="LCube Studios"]` contains "Kaplan"); `[vp] 9 skill groups`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS. **Step 5:** Commit `feat: about and experience sections`.

### Task 7: Products, certifications, education, contact

**Files:**
- Create: `components/Products.js` (4 cards in a hairline grid: label mono, name display, line; whole card is a link opening the company project page in a new tab, `↗`), `components/Certifications.js` (7 typeset names, issuer mono), `components/Education.js` (one row: degree + school · languages), `components/Contact.js` (big heading "Let's work together", email as mailto link, the four `links` as icon + label rows, a short line "Prefer LinkedIn? Message me there.")
- Modify: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `products`, `certifications`, `education`, `languages`, `person.email`, `links` (Task 2); `Section` (Task 4).

- [ ] **Step 1:** Smoke checks: `[vp] 4 product links to thesingularitybox.com/projects/`; `[vp] 7 certifications`; `[vp] contact has mailto:dennys@thesingularitybox.com`; `[vp] external links have rel noopener`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS. **Step 5:** Commit `feat: products, certifications, education and contact`.

### Task 8: Cleanup, reduced motion, build and preview

**Files:**
- Delete: `components/TerminalNav.js`, `components/SectionHeader.js`, `components/Skills.js`, `components/Projects.js`, old `components/About.js`/`Experience.js`/`Contact.js`/`Hero.js`/`Certifications.js`/`Footer.js` if not already replaced in place
- Modify: `app/icon.svg` (cube mark like the company site, cyan on transparent), `README.md` (v3 description, how to run, `npm test`, `npm run smoke`), `scripts/smoke.mjs`, `.gitignore` (`qa/`)

- [ ] **Step 1:** Smoke check `[reduced] every section visible` (context `reducedMotion: 'reduce'`, every `[data-section]` computed opacity `1`).
- [ ] **Step 2:** FAIL or PASS — if PASS already, keep it as a guard.
- [ ] **Step 3:** Delete dead components, update icon and README; `grep -rn "term-\|green-" app components` returns nothing.
- [ ] **Step 4:** `npm test` PASS; `npm run smoke` PASS (all viewports, no console errors); clean production build: `docker run --rm -v "$PWD":/src:ro node:20-alpine sh -c 'mkdir /app && cd /src && tar --exclude=./node_modules --exclude=./.next -cf - . | tar -xf - -C /app && cd /app && npm ci && npm run build'` → `Compiled successfully`.
- [ ] **Step 5:** Commit `chore: remove terminal theme, README for v3`; push branch `redesign`; leave the Docker preview running on http://localhost:3100 and send Kira the 390/1440 screenshots for review. (Release to `main-v2` happens only after Kira approves, per the spec's Release section.)
