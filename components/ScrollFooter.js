"use client";

import { useEffect, useRef } from "react";

const YEAR = 2026;
const pad3 = (n) => String(n).padStart(3, "0");
const BOTTOM = "calc(env(safe-area-inset-bottom, 0px) + clamp(12px, 2vw, 24px))";
const overlay =
  "pointer-events-none fixed z-40 font-mono text-[10px] uppercase tracking-[0.25em] [text-shadow:0_0_8px_#05070b,0_0_14px_#05070b]";

/**
 * slx-style "footer": no footer block, just two small fixed overlays — "© 2026 DENNYS CEDEÑO"
 * bottom left (lg and up, clear of the centered bottom panels) and the page scroll percentage (000%–100%) over a thin cyan bar bottom right.
 * A short spacer ends every page so the overlays never sit on the last content.
 * Updates without animation (reduced-motion safe).
 */
export default function ScrollFooter({ spacer = true, percent = true }) {
  const num = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
      if (num.current) num.current.textContent = `${pad3(Math.round(p * 100))}%`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      ro.disconnect();
    };
  }, []);

  return (
    <footer className={spacer ? "h-16 bg-sb-black md:h-20" : "h-0"}>
      {/* Bottom left: copyright */}
      <p
        className={`${overlay} hidden pb-[7px] text-sb-muted lg:block`}
        style={{ left: "calc(env(safe-area-inset-left, 0px) + clamp(14px, 2.4vw, 32px))", bottom: BOTTOM }}
      >
        © {YEAR} Dennys Cedeño
      </p>
      {/* Bottom right: scroll percentage over a thin cyan bar */}
      <div
        className={`${overlay} ${percent ? "hidden md:flex" : "hidden"} w-[54px] flex-col items-end gap-1.5 text-white/80 md:w-[64px]`}
        style={{ right: "calc(env(safe-area-inset-right, 0px) + clamp(14px, 2.4vw, 32px))", bottom: BOTTOM }}
      >
        <span ref={num} aria-hidden="true" className="tabular-nums">
          000%
        </span>
        <span className="relative block h-px w-full bg-white/15">
          <span ref={bar} className="absolute inset-0 origin-left bg-sb-cyan shadow-[0_0_6px_#8ef0f5]" style={{ transform: "scaleX(0)" }} />
        </span>
      </div>
      <p className="sr-only lg:hidden">© {YEAR} Dennys Cedeño</p>
    </footer>
  );
}
