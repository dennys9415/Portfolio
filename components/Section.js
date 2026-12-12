import { Label } from "@/components/ui/Frame";

/** One page section: anchor target (clears the fixed header), mono label and heading. */
export default function Section({ id, label, title, children, className = "" }) {
  return (
    <section id={id} data-section className={`scroll-mt-24 border-t border-sb-line py-20 md:py-28 ${className}`}>
      {label ? <Label>{label}</Label> : null}
      {title ? <h2 className="mt-5 max-w-[40rem] font-display text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.08] tracking-[-0.03em] text-white">{title}</h2> : null}
      {children}
    </section>
  );
}
