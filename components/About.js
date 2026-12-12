import Section from "@/components/Section";
import { skills } from "@/lib/content";

// What I do: skill groups from the CV as hairline chips.
export default function About() {
  return (
    <Section id="about" label="What I do" title="Infrastructure that ships, scales and stays secure.">
      <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} data-skill-group>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-sb-cyan">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="border border-sb-line px-2.5 py-1.5 text-[13px] text-white/75">{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
