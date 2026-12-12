import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import Portal from "@/components/ui/Portal";
import { Label } from "@/components/ui/Frame";
import { person, links } from "@/lib/content";

const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-sb-cyan";
const ICONS = { LinkedIn: Linkedin, GitHub: Github };

// Name, title and availability on the left; the portrait inside the glowing portal on the right.
export default function Hero() {
  const social = links.filter((l) => ICONS[l.label]);
  return (
    <section id="hero" data-section className="grid items-center gap-14 pb-20 pt-28 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-20 lg:pb-28 lg:pt-44">
      <div className="order-2 lg:order-none">
        <Label>Portfolio</Label>
        <h1 className="mt-7 font-display text-[clamp(44px,6.2vw,92px)] font-normal leading-[0.98] tracking-[-0.04em] text-white">{person.name}</h1>
        <p className="mt-6 font-display text-[clamp(20px,2vw,28px)] leading-snug tracking-[-0.02em] text-sb-glow">{person.title}</p>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.22em] text-sb-muted">{person.subtitle}</p>
        <p className="mt-7 inline-flex items-center gap-3 border border-sb-cyan/40 bg-sb-cyan/[0.06] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sb-glow">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sb-cyan shadow-[0_0_10px_#8ef0f5]" />
          {person.status}
        </p>
        <p className="mt-7 max-w-[36rem] text-[16px] leading-relaxed text-white/75">{person.summary}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#contact" className={`inline-flex items-center gap-3 bg-sb-glow px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.25em] text-sb-black transition hover:bg-white ${focus}`}>
            Contact me <span aria-hidden="true">→</span>
          </a>
          {social.map((l) => {
            const Icon = ICONS[l.label];
            return (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 border border-white/20 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/80 transition hover:border-sb-cyan hover:text-sb-cyan ${focus}`}>
                <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {l.label}
              </a>
            );
          })}
        </div>
      </div>
      <Portal className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-none lg:max-w-[440px]">
        <div className="relative aspect-square overflow-hidden">
          <Image src={person.photo.src} alt={person.photo.alt} width={900} height={900} priority sizes="(min-width: 1024px) 440px, 360px" className="absolute inset-x-[22px] bottom-[22px] h-[82%] w-[calc(100%-44px)] object-contain object-bottom md:inset-x-[30px] md:bottom-[30px] md:w-[calc(100%-60px)]" />
        </div>
      </Portal>
    </section>
  );
}
