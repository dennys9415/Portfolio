// Thin hairline box with brighter corner ticks (slx-style framed panel).
export default function Frame({ as: Tag = "div", className = "", children, ...rest }) {
  const tick = "pointer-events-none absolute h-3 w-3 border-white/45";
  return (
    <Tag className={`relative border border-sb-line ${className}`} {...rest}>
      <span aria-hidden="true" className={`${tick} -left-px -top-px border-l border-t`} />
      <span aria-hidden="true" className={`${tick} -right-px -top-px border-r border-t`} />
      <span aria-hidden="true" className={`${tick} -bottom-px -left-px border-b border-l`} />
      <span aria-hidden="true" className={`${tick} -bottom-px -right-px border-b border-r`} />
      {children}
    </Tag>
  );
}

/** Mono uppercase label with a short cyan bar in front. */
export function Label({ children, className = "" }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-sb-muted ${className}`}>
      <span aria-hidden="true" className="h-3 w-px bg-sb-cyan" />
      {children}
    </p>
  );
}

/** Mono uppercase text link with an arrow. */
export function MonoLink({ href, children, className = "", ...rest }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 border-b border-white/30 pb-1 font-mono text-[12px] uppercase tracking-[0.25em] text-white transition hover:border-sb-cyan hover:text-sb-cyan ${className}`}
      {...rest}
    >
      {children}
      <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
    </a>
  );
}
