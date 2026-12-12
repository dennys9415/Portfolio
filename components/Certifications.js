import Section from "@/components/Section";
import { certifications } from "@/lib/content";

// Typeset certification names, no dates.
export default function Certifications() {
  return (
    <Section id="certifications" label="Certifications" title="Certified across cloud, networking and security">
      <ul className="mt-12 grid border-l border-t border-sb-line sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c) => (
          <li key={`${c.issuer}-${c.name}`} className="flex min-h-[120px] flex-col justify-center gap-1.5 border-b border-r border-sb-line p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-sb-cyan">{c.issuer}</span>
            <span className="font-display text-[19px] leading-tight text-white">{c.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
