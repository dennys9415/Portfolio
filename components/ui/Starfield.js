"use client";

import { useEffect, useRef } from "react";

// Fixed dark starfield + soft cyan glow behind the page. Drawn once per resize; no animation loop.
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth, h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      seed = 7;
      const n = Math.round((w * h) / 2600);
      for (let i = 0; i < n; i++) {
        const x = rand() * w, y = rand() * h, r = rand();
        ctx.fillStyle = r > 0.97 ? "rgba(201,251,253,0.85)" : `rgba(255,255,255,${0.12 + r * 0.35})`;
        const size = r > 0.97 ? 1.6 : r > 0.8 ? 1.1 : 0.8;
        ctx.fillRect(x, y, size, size);
      }
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-sb-black">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div className="absolute left-1/2 top-[38%] h-[70vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(142,240,245,0.10),rgba(142,240,245,0.03)_55%,transparent)]" />
      <div className="absolute left-1/2 top-[38%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,251,253,0.18),transparent)] blur-md" />
    </div>
  );
}
