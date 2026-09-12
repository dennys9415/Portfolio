import SectionHeader from "@/components/SectionHeader";

// Real orgs from your work history — add exact dates whenever you like.
const commits = [
  {
    hash: "a1b2c3d",
    role: "Founder & Lead Engineer",
    org: "Singularity Box",
    period: "present",
    desc: "Design, deploy and operate full tech stacks for startups and companies: cloud, DevOps, networking, security and AI.",
  },
  {
    hash: "e4f5a6b",
    role: "DevOps Engineer — Contractor",
    org: "Lcube Studios",
    period: "recent",
    desc: "DevOps services, application development and infrastructure for multiple clients, including Giving Gap and Kaplan.",
  },
  {
    hash: "c7d8e9f",
    role: "Infrastructure & DevOps",
    org: "Crypto Repair",
    period: "recent",
    desc: "Application development, networking maintenance and cloud infrastructure — containers, CI/CD, provisioning and monitoring.",
  },
  {
    hash: "b3c4d5e",
    role: "Network & Cybersecurity Engineer",
    org: "Skytechnosa (Ecuador)",
    period: "earlier",
    desc: "Networking infrastructure, cybersecurity and monitoring for national banks and companies — SD-WAN and Wi-Fi solutions.",
  },
  {
    hash: "f6a7b8c",
    role: "Infrastructure Engineer",
    org: "Slingshot",
    period: "earlier",
    desc: "Application development and infrastructure for a VoIP business phone provider serving the US and Canada.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-16">
      <SectionHeader cmd="git log --oneline" comment="experience" />
      <div className="win">
        <div className="win-bar">
          <span className="cmd-green">~/career (main)</span>
        </div>
        <ol className="divide-y divide-term-border">
          {commits.map((c) => (
            <li key={c.hash} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="text-yellow-500/80">{c.hash}</span>
                <span className="font-semibold text-white">{c.role}</span>
                <span className="text-zinc-500">@ {c.org}</span>
                <span className="ml-auto rounded border border-term-border px-2 py-0.5 text-[11px] text-green">
                  {c.period}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
