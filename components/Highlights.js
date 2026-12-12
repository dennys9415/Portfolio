import { highlights } from "@/lib/content";

// Big numbers under the hero, in a hairline grid.
export default function Highlights() {
  return (
    <section id="highlights" data-section aria-label="Highlights" className="grid grid-cols-2 border-l border-t border-sb-line lg:grid-cols-4">
      {highlights.map((h) => (
        <div key={h.label} className="border-b border-r border-sb-line px-5 py-7 md:px-7 md:py-9">
          <p className="font-display text-[clamp(32px,4vw,56px)] font-normal leading-none tracking-[-0.04em] text-sb-cyan [text-shadow:0_0_28px_rgba(142,240,245,0.3)]">{h.value}</p>
          <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.22em] text-sb-muted md:text-[11px]">{h.label}</p>
        </div>
      ))}
    </section>
  );
}
