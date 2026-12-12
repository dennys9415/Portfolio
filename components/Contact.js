import { Github, Globe, Instagram, Linkedin, Mail } from "lucide-react";
import Section from "@/components/Section";
import Frame from "@/components/ui/Frame";
import { person, links } from "@/lib/content";

const ICONS = { Linkedin, Github, Instagram, Globe };
const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-sb-cyan";

// Email first, then the profile links.
export default function Contact() {
  return (
    <Section id="contact" label="Contact" title="Let's work together" className="pb-32">
      <Frame className="mt-12 grid gap-10 bg-sb-black/60 p-7 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-[16px] leading-relaxed text-white/75">Available for contract work. Tell me about the role or the stack and I&apos;ll get back to you.</p>
          <a href={`mailto:${person.email}`} className={`mt-6 inline-flex items-center gap-3 font-display text-[clamp(17px,2.4vw,30px)] tracking-[-0.02em] text-sb-glow transition hover:text-white ${focus}`}>
            <Mail className="h-6 w-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{person.email}</span>
          </a>
          <p className="mt-4 text-[14px] text-white/55">Prefer LinkedIn? Message me there.</p>
        </div>
        <ul className="divide-y divide-sb-line border-y border-sb-line">
          {links.map((l) => {
            const Icon = ICONS[l.icon];
            return (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={`group flex items-center gap-4 py-4 text-white/80 transition hover:text-sb-cyan ${focus}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-[12px] uppercase tracking-[0.22em]">{l.label}</span>
                  <span aria-hidden="true" className="ml-auto text-white/40 group-hover:text-sb-cyan">↗</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Frame>
    </Section>
  );
}
