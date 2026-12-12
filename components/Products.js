import Section from "@/components/Section";
import { products } from "@/lib/content";

const focus = "focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-sb-cyan";

// Own products built under Singularity Box; each card opens its page on the company site.
export default function Products() {
  return (
    <Section id="products" label="Products" title="What I'm building at Singularity Box">
      <ul className="mt-12 grid border-l border-t border-sb-line sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <li key={p.slug} className="contents">
            <a href={p.href} target="_blank" rel="noopener noreferrer" className={`group relative flex min-h-[220px] flex-col border-b border-r border-sb-line p-6 transition-colors hover:bg-white/[0.04] ${focus}`}>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-sb-muted">{p.label}</span>
              <span className="mt-auto font-display text-[28px] tracking-[-0.02em] text-white transition group-hover:text-sb-cyan">{p.name}</span>
              <span className="mt-3 text-[14px] leading-relaxed text-white/65">{p.line}</span>
              <span aria-hidden="true" className="absolute right-5 top-5 text-white/45 transition group-hover:text-sb-cyan">↗</span>
              <span className="sr-only"> (opens on thesingularitybox.com in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
