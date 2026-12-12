import Section from "@/components/Section";
import { education, languages } from "@/lib/content";

// One compact row: degree and school, then languages.
export default function Education() {
  return (
    <Section id="education" label="Education & languages">
      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="font-display text-[clamp(22px,2.4vw,32px)] leading-tight tracking-[-0.02em] text-white">{education.degree}</p>
          <p className="mt-2 text-[15px] text-white/65">{education.school}</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {languages.map((l) => (
            <li key={l} className="border border-sb-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">{l}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
