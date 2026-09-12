import SectionHeader from "@/components/SectionHeader";
import { ArrowUpRight } from "lucide-react";

// Real projects from your work — refine wording/links as you like.
const projects = [
  {
    title: "Giving Gap",
    role: "Contractor · Lcube Studios",
    desc: "Platform advancing racial equity in giving — connecting people to Black-founded nonprofits. React frontend and APIs integrated with Google APIs.",
    stack: ["React", "APIs", "Google APIs"],
  },
  {
    title: "Crypto Repair",
    role: "Infrastructure & DevOps",
    desc: "App development, networking maintenance and cloud infrastructure: containers, orchestration, CI/CD, provisioning and monitoring.",
    stack: ["Docker", "CI/CD", "Cloud"],
  },
  {
    title: "Skytechnosa",
    role: "Network & Security · Ecuador",
    desc: "Networking infrastructure, cybersecurity and monitoring for national banks and companies. SD-WAN and Wi-Fi solutions.",
    stack: ["SD-WAN", "Security", "Networking"],
  },
  {
    title: "Slingshot",
    role: "Infrastructure",
    desc: "Application development and infrastructure for a VoIP business phone provider serving the US and Canada.",
    stack: ["VoIP", "Infra"],
  },
  {
    title: "Kaplan",
    role: "Contractor · Cryptorepair & Lcube",
    desc: "Digital tools and infrastructure support for an education / health-tech platform.",
    stack: ["Cloud", "DevOps"],
  },
  {
    title: "Lcube Studios",
    role: "DevOps · Contractor",
    desc: "DevOps services for a tech consultancy — from concept to production, launch and scaling.",
    stack: ["DevOps", "Cloud"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-16">
      <SectionHeader cmd="ls ~/projects" comment={`${projects.length} entries`} />
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.title}
            className="win group flex flex-col p-5 transition hover:-translate-y-1 hover:border-green/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-green/60">drwx</span>
                  <span className="font-semibold text-white group-hover:text-green">
                    {p.title}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{p.role}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-green" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
