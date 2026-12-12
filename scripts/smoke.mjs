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
];

/** Checks that need their own browser context. Each gets { browser, base }. */
const special = [];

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
