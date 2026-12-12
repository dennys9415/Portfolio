// Portfolio smoke test: loads / in a real browser at phone, tablet and desktop widths,
// runs every check below, fails on any console error, and writes qa/portfolio-<width>.png.
// Usage: npm run smoke [-- http://localhost:3100]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:3100';
const VIEWPORTS = [
  { name: '390', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  { name: '768', viewport: { width: 768, height: 1024 }, hasTouch: true },
  { name: '1440', viewport: { width: 1440, height: 900 } },
];

const failures = [];
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${!ok && detail ? ` — ${detail}` : ''}`);
  if (!ok) failures.push(label);
};

/** Checks that run once per viewport. Each gets { page, vp, ctx }. */
const perViewport = [
  async ({ page, vp }) => {
    check(`[${vp.name}] exactly one h1`, (await page.locator('h1').count()) === 1);
  },
  // Task 5: hero and highlights
  async ({ page, vp }) => {
    const h1 = (await page.locator('h1').first().textContent()) ?? '';
    check(`[${vp.name}] h1 contains "Dennys Cedeño"`, h1.includes('Dennys Cedeño'), h1);
    const hero = (await page.locator('#hero').textContent()) ?? '';
    check(`[${vp.name}] status says "Available for contract work"`, hero.includes('Available for contract work'));
    const alt = (await page.locator('#hero img').first().getAttribute('alt').catch(() => '')) ?? '';
    check(`[${vp.name}] hero img alt contains "Dennys"`, alt.includes('Dennys'), alt);
    const cta = await page.locator('#hero a', { hasText: 'Contact me' }).first().getAttribute('href').catch(() => null);
    check(`[${vp.name}] Contact me links to #contact`, cta === '#contact', String(cta));
    const hl = (await page.locator('#highlights').textContent()) ?? '';
    check(`[${vp.name}] highlights show 40% and 99.9%`, hl.includes('40%') && hl.includes('99.9%'));
    if (vp.name === '390') {
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      check(`[${vp.name}] no horizontal overflow`, over <= 0, `${over}px`);
    }
  },
  // Task 6: about and experience
  async ({ page, vp }) => {
    const orgs = await page.$$eval('[data-org]', (els) => els.map((e) => e.getAttribute('data-org')));
    const want = ['Singularity Box', 'LCube Studios', 'Slingshot', 'Crypto Repair', 'Skytechnosa', 'CNT'];
    check(`[${vp.name}] experience lists 6 orgs in order`, JSON.stringify(orgs) === JSON.stringify(want), JSON.stringify(orgs));
    const lcube = (await page.locator('[data-org="LCube Studios"]').textContent().catch(() => '')) ?? '';
    check(`[${vp.name}] Kaplan appears under LCube`, lcube.includes('Kaplan'));
    check(`[${vp.name}] 9 skill groups`, (await page.locator('[data-skill-group]').count()) === 9);
  },
  // Task 7: products, certifications, education, contact
  async ({ page, vp }) => {
    const prod = await page.$$eval('#products a', (els) => els.map((e) => e.href).filter((h) => h.startsWith('https://www.thesingularitybox.com/projects/')));
    check(`[${vp.name}] 4 product links to thesingularitybox.com/projects/`, prod.length === 4, String(prod.length));
    check(`[${vp.name}] 7 certifications`, (await page.locator('#certifications li').count()) === 7);
    const mail = await page.locator('#contact a[href="mailto:dennys@thesingularitybox.com"]').count();
    check(`[${vp.name}] contact has mailto:dennys@thesingularitybox.com`, mail >= 1);
    const bad = await page.$$eval('a[target="_blank"]', (els) => els.filter((e) => !(e.rel || '').includes('noopener')).length);
    check(`[${vp.name}] external links have rel noopener`, bad === 0, `${bad} without`);
    const edu = (await page.locator('#education').textContent()) ?? '';
    check(`[${vp.name}] education names the university`, edu.includes('Universidad Politécnica Salesiana'));
  },
  // Final review fixes
  async ({ page, vp }) => {
    if (vp.name !== '390') return;
    const pct = await page.$$eval('footer [aria-hidden="true"].tabular-nums', (els) => els.some((e) => e.offsetParent !== null));
    check(`[${vp.name}] scroll % hidden on phones`, !pct);
    const email = await page.locator('#contact a[href^="mailto:"]').evaluate((el) => {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      return el.getBoundingClientRect().height <= fs * 1.8;
    });
    check(`[${vp.name}] email stays on one line`, email);
    const headerContact = await page.locator('header a[href="#contact"]:visible').count();
    check(`[${vp.name}] header shows a Contact link on phones`, headerContact >= 1);
  },
  // Task 4: page shell
  async ({ page, vp }) => {
    const ids = await page.$$eval('[data-section]', (els) => els.map((e) => e.id));
    const want = ['hero', 'highlights', 'about', 'work', 'products', 'certifications', 'education', 'contact'];
    check(`[${vp.name}] sections in order`, JSON.stringify(ids) === JSON.stringify(want), JSON.stringify(ids));
  },
  async ({ page, vp }) => {
    if (vp.name !== '1440') return;
    await page.click('[data-nav="desktop"] a[href="#work"]');
    await page.waitForTimeout(1000);
    const [top, header] = await page.evaluate(() => [
      document.querySelector('#work h2').getBoundingClientRect().top,
      document.querySelector('header').getBoundingClientRect().height,
    ]);
    check(`[${vp.name}] nav click lands below header`, top >= header, `h2 top ${top}, header ${header}`);
    await page.goto(page.url().split('#')[0], { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const el = document.activeElement;
      return el && el.tagName === 'A' ? getComputedStyle(el).outlineStyle : 'not-a-link';
    });
    check(`[${vp.name}] first Tab focuses a visible link`, outline !== 'none' && outline !== 'not-a-link', outline);
  },
];

/** Checks that need their own browser context. Each gets { browser, base }. */
const special = [
  // Task 8: reduced motion shows everything at once
  async ({ browser, base }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    const hidden = await page.$$eval('[data-section]', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').map((e) => e.id));
    check('[reduced] every section visible', hidden.length === 0, hidden.join(','));
    await ctx.close();
  },
];

mkdirSync('qa', { recursive: true });
const browser = await chromium.launch();
try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext(vp);
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    for (const c of perViewport) await c({ page, vp, ctx });
    await page.screenshot({ path: `qa/portfolio-${vp.name}.png`, fullPage: true });
    check(`[${vp.name}] no console errors`, errors.length === 0, errors.join(' | ').slice(0, 300));
    await ctx.close();
  }
  for (const c of special) await c({ browser, base });
} finally {
  await browser.close();
}
process.exit(failures.length ? 1 : 0);
