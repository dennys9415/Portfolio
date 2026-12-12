"use client";

import { useEffect } from "react";

/**
 * Scroll-linked effects for the editorial page, driven by one rAF scroll loop:
 *  - [data-sw] words fade in as they rise into view and fade out as they leave the top.
 *  - [data-count] numbers count up the first time they are seen.
 * Reduced motion: nothing runs and everything stays fully visible.
 */
export default function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const words = [...document.querySelectorAll("[data-sw] [data-w]")];
    const counters = [...document.querySelectorAll("[data-count]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const w of words) {
        const t = w.getBoundingClientRect().top / vh; // 1 = bottom edge, 0 = top edge
        let o = 1;
        if (t > 0.82) o = (1.02 - t) / 0.2; // entering from below
        else if (t < 0.22) o = (t + 0.02) / 0.24; // leaving at the top
        o = Math.max(0.06, Math.min(1, o));
        w.style.opacity = o.toFixed(3);
        w.style.transform = `translateY(${((1 - o) * 10).toFixed(1)}px)`;
      }
      for (const c of counters) {
        if (c.dataset.done) continue;
        const r = c.getBoundingClientRect();
        if (r.top < vh * 0.85) {
          c.dataset.done = "1";
          const end = parseFloat(c.dataset.count);
          const dec = (c.dataset.count.split(".")[1] || "").length;
          const start = performance.now();
          const tick = (now) => {
            const k = Math.min(1, (now - start) / 1400);
            const e = 1 - Math.pow(1 - k, 3);
            c.textContent = (end * e).toFixed(dec);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      }
    };
    const queue = () => frame || (frame = requestAnimationFrame(update));
    // Counters start from 0 only when JS runs (the server HTML shows the real value).
    counters.forEach((c) => (c.textContent = "0"));
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
