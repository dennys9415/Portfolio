import Section from "@/components/Section";
import { experience } from "@/lib/content";

const Points = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((p) => (
      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
        <span aria-hidden="true" className="mt-[10px] h-px w-3 shrink-0 bg-sb-cyan/70" />
        {p}
      </li>
    ))}
  </ul>
);

// One hairline row per employer, current first. No dates by design (they live in the CV).
export default function Experience() {
  return (
    <Section id="work" label="Experience" title="Where I've worked">
      <ol className="mt-12 border-t border-sb-line">
        {experience.map((e) => (
          <li key={e.org} data-org={e.org} className="grid gap-5 border-b border-sb-line py-9 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-12">
            <div>
              <h3 className="font-display text-[26px] font-normal leading-tight tracking-[-0.02em] text-white">{e.org}</h3>
              <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-sb-muted">{e.role}</p>
            </div>
            <div>
              <Points items={e.points} />
              {e.clients ? (
                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-sb-muted">Client work</p>
                  <ul className="mt-4 grid gap-6 border-l border-sb-line pl-5 lg:grid-cols-2">
                    {e.clients.map((c) => (
                      <li key={c.name}>
                        <p className="font-display text-[18px] text-sb-cyan">{c.name}</p>
                        <div className="mt-2"><Points items={c.points} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
