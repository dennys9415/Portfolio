"use client";

import { useEffect, useState } from "react";
import { nav, person } from "@/lib/content";

const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-sb-cyan";

// Fixed header: transparent at the top, solid once the page scrolls (like the company site).
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-sb-line bg-sb-black" : "border-transparent bg-transparent"}`}>
      <a href="#top" className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-sb-black focus:px-3 focus:py-2 focus:text-sm ${focus}`}>
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-6 md:h-[76px] md:px-12">
        <a href="#top" className={`font-display text-[18px] font-medium tracking-[-0.02em] ${focus}`}>
          {person.name}
        </a>
        <nav data-nav="desktop" aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className={`font-mono text-[11px] uppercase tracking-[0.25em] text-white/70 transition hover:text-sb-cyan ${focus}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:hidden">
        <a href="#contact" className={`inline-flex h-10 items-center bg-sb-glow px-4 font-mono text-[11px] uppercase tracking-[0.22em] text-sb-black ${focus}`}>
          Contact
        </a>
        <button
          type="button"
          className={`inline-flex h-10 items-center border border-white/25 px-4 font-mono text-[11px] uppercase tracking-[0.25em] md:hidden ${focus}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-sb-line bg-sb-black px-6 pb-4 md:hidden">
        {nav.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`block py-3 text-lg text-white/90 ${focus}`}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
