"use client";

import { useEffect, useState } from "react";
import { person } from "@/lib/content";

const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-sb-cyan";
const links = [
  { label: "The record", href: "#record" },
  { label: "Proof", href: "#proof" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const u = () => setSolid(window.scrollY > 40);
    u();
    window.addEventListener("scroll", u, { passive: true });
    return () => window.removeEventListener("scroll", u);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-[#04060a]/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 md:h-20 md:px-14">
        <a href="#top" className={`text-[19px] font-light tracking-[-0.01em] ${focus}`}>{person.name}</a>
        <nav aria-label="Main" className="flex items-center gap-6 md:gap-9">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`hidden text-[12px] uppercase tracking-[0.18em] text-white/75 transition hover:text-white md:inline ${focus}`}>{l.label}</a>
          ))}
          <a href="#contact" className={`border border-white/70 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] transition hover:border-sb-cyan hover:text-sb-cyan md:px-6 md:py-3 md:text-[12px] ${focus}`}>Let&apos;s talk</a>
        </nav>
      </div>
    </header>
  );
}
