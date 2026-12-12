import Image from "next/image";
import { Github, Instagram, Linkedin, Globe, Mail } from "lucide-react";
import Reveal from "./Reveal";
import Words from "./Words";
import { person, editorial, highlights, certifications, products, links } from "@/lib/content";

const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-sb-cyan";
const wrap = "mx-auto w-full max-w-[1320px] px-6 md:px-14";
const eyebrow = "text-[11px] uppercase tracking-[0.22em] text-sb-cyan";

/** Cyan halftone dots fading in from the edges, plus a soft glow (the page's texture). */
export function Halftone({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(rgba(142,240,245,0.22)_1px,transparent_1.3px)] [background-size:7px_7px] [mask-image:radial-gradient(75%_70%_at_50%_45%,transparent_35%,black_100%)]" />
      <div className="absolute -right-[15%] top-[10%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(142,240,245,0.12),transparent)]" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" data-section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#04060a] pb-24 pt-32">
      <Halftone />
      <div className={`relative ${wrap}`}>
        <Reveal>
          <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-sb-glow">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sb-cyan shadow-[0_0_10px_#8ef0f5]" />
            {person.status}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-8 max-w-[15ch] text-[clamp(44px,7.2vw,112px)] lg:max-w-none font-extralight leading-[1.02] tracking-[-0.035em] text-[#f3f7f8]">
            {editorial.statement.map((l, i) => (
              <span key={l} className={`block ${i === editorial.statement.length - 1 ? "text-sb-cyan" : ""}`}>
                {l.split(" ").map((w, j) => (
                  <span key={j}>
                    <span className="inline-block animate-fade-up" style={{ animationDelay: `${150 + (i * 3 + j) * 90}ms` }}>{w}</span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </Reveal>
        <Reveal delay={260}>
          <p className="mt-9 max-w-[44rem] text-[clamp(17px,1.5vw,21px)] font-light leading-relaxed text-white/75">{editorial.intro}</p>
        </Reveal>
        <Reveal delay={360}>
          <p className="mt-10 text-[12px] uppercase tracking-[0.22em] text-white/45">{person.name} · {person.title}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" data-section className="relative border-t border-white/10 bg-[#04060a] text-white">
      <div className={`grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 ${wrap}`}>
        <Reveal className="relative mx-auto w-full max-w-[460px] lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#04060a]">
            <Image src={person.photo.src} alt={person.photo.alt} width={900} height={900} sizes="(min-width: 1024px) 460px, 90vw" className="absolute inset-x-0 bottom-0 h-[88%] w-full object-contain object-bottom grayscale contrast-[1.12]" />
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-white/45">{person.name}, {person.subtitle}</p>
        </Reveal>
        <div>
          <Reveal><p className="text-[11px] uppercase tracking-[0.22em] text-sb-cyan">The story</p></Reveal>
          {editorial.story.map((p, i) => (
            <Reveal key={p.slice(0, 20)} delay={100 + i * 100}>
              <p className="mt-6 text-[clamp(18px,1.6vw,23px)] font-light leading-[1.6] text-white/75"><Words>{p}</Words></p>
            </Reveal>
          ))}
          <Reveal delay={320}>
            <p className="mt-12 border-l-2 border-sb-cyan pl-6 text-white text-[clamp(24px,2.6vw,38px)] font-light italic leading-[1.25] tracking-[-0.02em]">{editorial.pull}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Record() {
  return (
    <section id="record" data-section className="relative scroll-mt-16 overflow-hidden bg-[#04060a] py-24 md:py-36">
      <Halftone className="opacity-60" />
      <div className={`relative ${wrap}`}>
        <Reveal><p className={eyebrow}>The record</p></Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 max-w-[16ch] text-[clamp(36px,5vw,76px)] font-extralight leading-[1.05] tracking-[-0.03em]"><Words>Not a CV. A track record.</Words></h2>
        </Reveal>
        <ol className="mt-16 border-t border-white/12">
          {editorial.record.map((r) => (
            <li key={r.n} className="border-b border-white/12">
              <div className="grid gap-6 py-12 md:grid-cols-[90px_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10 md:py-16">
                <span className="text-[clamp(40px,4vw,60px)] font-extralight leading-none text-white/35"><Words>{r.n}</Words></span>
                <h3 className="text-[clamp(26px,2.4vw,36px)] font-light leading-[1.15] tracking-[-0.02em]">
                  {r.title.map((t) => <Words key={t} className="block">{t}</Words>)}
                </h3>
                <div>
                  <p className="text-[17px] font-light leading-relaxed text-white/90"><Words>{r.lead}</Words></p>
                  <p className="mt-4 text-[16px] font-light leading-relaxed text-white/55"><Words>{r.body}</Words></p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "40%" → counts 0→40 then shows the suffix; ranges like "20–30+" stay as text. */
function Count({ value }) {
  const m = /^(\d+(?:\.\d+)?)(\D*)$/.exec(value);
  if (!m) return value;
  return (
    <>
      <span data-count={m[1]}>{m[1]}</span>
      {m[2]}
    </>
  );
}

export function Proof() {
  return (
    <section id="proof" data-section className="scroll-mt-16 bg-[#071016] py-24 md:py-32">
      <div className={wrap}>
        <Reveal><p className={eyebrow}>Proof</p></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 md:gap-x-12">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 80}>
              <p className="text-[clamp(40px,4.6vw,76px)] font-extralight leading-none tracking-[-0.04em] text-sb-cyan tabular-nums"><Count value={h.value} /></p>
              <p className="mt-4 max-w-[14rem] text-[13px] font-light leading-snug text-white/60">{h.label}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20 border-t border-white/12 pt-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">Worked with</p>
          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-[clamp(20px,2vw,28px)] font-light tracking-[-0.01em] text-white/85">
            {editorial.workedWith.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </Reveal>
        <Reveal className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">Certified</p>
            <ul className="mt-5 space-y-2 text-[16px] font-light text-white/75">
              {certifications.map((c) => <li key={c.name}><span className="text-white/45">{c.issuer}</span> · {c.name}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">Also building, at Singularity Box</p>
            <ul className="mt-5 space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={`group text-[16px] font-light text-white/75 transition hover:text-sb-cyan ${focus}`}>
                    <span className="text-white">{p.name}</span> · {p.label} <span aria-hidden="true" className="text-white/40 group-hover:text-sb-cyan">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ICONS = { Linkedin, Github, Instagram, Globe };

export function Close() {
  return (
    <section id="contact" data-section className="relative scroll-mt-16 overflow-hidden bg-[#04060a] pb-16 pt-28 md:pt-40">
      <Halftone />
      <div className={`relative ${wrap}`}>
        <Reveal>
          <h2 className="max-w-[14ch] text-[clamp(44px,7vw,108px)] font-extralight leading-[1.02] tracking-[-0.035em]">
            {editorial.close.map((l, i) => <span key={l} className={`block ${i ? "text-sb-cyan" : ""}`}>{l}</span>)}
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-8 max-w-[34rem] text-[18px] font-light leading-relaxed text-white/70">{person.status}. Tell me about the role or the stack, and I&apos;ll get back to you.</p>
          <a href={`mailto:${person.email}`} className={`mt-10 inline-flex items-center gap-4 border border-white/70 px-7 py-4 text-[13px] uppercase tracking-[0.18em] transition hover:border-sb-cyan hover:text-sb-cyan ${focus}`}>
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {person.email}
          </a>
        </Reveal>
        <footer className="mt-28 flex flex-col gap-6 border-t border-white/12 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] font-light text-white/50">© 2026 {person.name} · {person.title}</p>
          <ul className="flex gap-5">
            {links.map((l) => {
              const Icon = ICONS[l.icon];
              return (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={`text-white/60 transition hover:text-sb-cyan ${focus}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </footer>
      </div>
    </section>
  );
}
