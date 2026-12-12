// The glowing portal from the :3004 frame hero, rebuilt in CSS so it can hold the contact form
// at any size: thick near-white neon edges, layered cyan bloom, a thin inner rim, a teal haze
// inside, a breathing halo behind it and a faint reflection below.
const EDGE_GLOW = [
  "0 0 2px #ffffff",
  "0 0 14px rgba(201,251,253,0.95)",
  "0 0 40px rgba(142,240,245,0.75)",
  "0 0 90px rgba(142,240,245,0.45)",
  "0 0 180px rgba(142,240,245,0.25)",
  "inset 0 0 2px #ffffff",
  "inset 0 0 18px rgba(201,251,253,0.9)",
  "inset 0 0 60px rgba(142,240,245,0.45)",
  "inset 0 0 140px rgba(142,240,245,0.18)",
].join(", ");

export default function Portal({ className = "", children }) {
  return (
    <div className={`relative ${className}`}>
      {/* Breathing halo */}
      <div
        aria-hidden="true"
        className="portal-breathe pointer-events-none absolute -inset-x-[45%] -inset-y-[22%] rounded-full mix-blend-screen"
        style={{ background: "radial-gradient(closest-side, rgba(142,240,245,0.26), rgba(142,240,245,0.1) 55%, transparent)" }}
      />
      {/* Reflection on the floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] right-[6%] top-full mt-6 hidden h-[34%] lg:block border-x-[10px] border-t-[10px] border-sb-glow/[0.08] blur-[3px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      {/* Interior haze */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 48%, rgba(52,132,140,0.62), rgba(30,92,104,0.6) 55%, rgba(12,44,56,0.78))",
        }}
      />
      {/* Neon edge (soft blur copy + crisp ring) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 border-[14px] border-[#e8fdfe] blur-[5px] md:border-[20px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border-[12px] border-[#effeff] md:border-[18px]"
        style={{ boxShadow: EDGE_GLOW }}
      />
      {/* Thin inner rim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-[22px] border border-sb-glow/50 shadow-[0_0_8px_rgba(142,240,245,0.5)] md:inset-[30px]" />
      <div className="relative">{children}</div>
    </div>
  );
}
