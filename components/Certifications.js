import SectionHeader from "@/components/SectionHeader";
import { BadgeCheck } from "lucide-react";

const certs = [
  { name: "Cisco CCNA", area: "Networking" },
  { name: "Fortinet Fortigate", area: "Security" },
  { name: "AWS", area: "Cloud" },
  { name: "Microsoft Azure", area: "Cloud" },
];

export default function Certifications() {
  return (
    <section id="certs" className="scroll-mt-20 py-16">
      <SectionHeader cmd="cat certs.txt" />
      <div className="win">
        <div className="win-bar">
          <span className="cmd-green">certs.txt</span>
        </div>
        <div className="grid gap-px bg-term-border sm:grid-cols-2">
          {certs.map((c) => (
            <div
              key={c.name}
              className="flex items-center gap-3 bg-term-panel px-5 py-4"
            >
              <BadgeCheck className="h-5 w-5 shrink-0 text-green" strokeWidth={1.8} />
              <span className="text-sm text-white">{c.name}</span>
              <span className="ml-auto text-xs text-zinc-500">{c.area}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
