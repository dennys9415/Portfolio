import SectionHeader from "@/components/SectionHeader";
import { ArrowUpRight } from "lucide-react";

// Our own products (each links to its page on thesingularitybox.com).
const products = [
  {
    title: "Sinapsis",
    role: "Product · Singularity Box",
    desc: "A company's private second brain: a living org graph, answers with sources from Slack, Notion, Gmail and more, and AI agents a person approves. Web app and Mac app, self-hosted.",
    stack: ["Next.js", "FastAPI", "Neo4j", "Claude / Ollama", "Tauri"],
    href: "https://thesingularitybox.com/projects/sinapsis",
  },
  {
    title: "GraphNova",
    role: "Product · Singularity Box",
    desc: "Living architecture maps: Claude drafts changes from notes and whiteboard photos, the team reviews and approves. Mac app and web app.",
    stack: ["Swift", "React Flow", "Node.js", "S3"],
    href: "https://thesingularitybox.com/projects/graphnova",
  },
  {
    title: "Signalix",
    role: "Product · Singularity Box",
    desc: "Private, end-to-end encrypted messaging with voice and video calls you can host yourself — web, iOS and Android.",
    stack: ["Next.js", "React Native", "NestJS", "WebRTC"],
    href: "https://thesingularitybox.com/projects/signalix",
  },
  {
    title: "Orbit",
    role: "Product · Singularity Box",
    desc: "A native iPhone app for the AI agents you run on your own servers — Ollama, vLLM or Claude.",
    stack: ["Swift", "SwiftUI", "Self-hosted AI"],
    href: "https://thesingularitybox.com/projects/orbit",
  },
];

// Contractor and consulting work for clients.
const clientWork = [
  {
    title: "Giving Gap",
    role: "Contractor · Lcube Studios",
    desc: "Platform advancing racial equity in giving — connecting people to Black-founded nonprofits. React frontend and APIs integrated with Google APIs.",
    stack: ["React", "APIs", "Azure"],
  },
  {
    title: "Lcube Studios",
    role: "DevOps · Contractor",
    desc: "DevOps and monthly maintenance for several client platforms — healthcare, education and nonprofit — across AWS, Azure and Linode.",
    stack: ["AWS", "Azure", "Linode", "DevOps"],
  },
  {
    title: "Slingshot",
    role: "Infrastructure · VoIP",
    desc: "VoIP telephony servers on Asterisk and a large-scale web scraping engine with its database and alerting, for a business phone provider serving the US and Canada.",
    stack: ["Asterisk", "VoIP", "Scraping", "Linode"],
  },
  {
    title: "Crypto Repair",
    role: "Infrastructure & DevOps",
    desc: "App development, networking maintenance and cloud infrastructure: containers, orchestration, CI/CD, provisioning and monitoring.",
    stack: ["Docker", "CI/CD", "Cloud"],
  },
  {
    title: "Kaplan",
    role: "Contractor · Cryptorepair & Lcube",
    desc: "Digital tools and infrastructure support for an education / health-tech platform.",
    stack: ["Cloud", "DevOps"],
  },
  {
    title: "Skytechnosa",
    role: "Network & Security · Ecuador",
    desc: "Networking infrastructure, cybersecurity and monitoring for national banks and companies. SD-WAN and Wi-Fi solutions.",
    stack: ["SD-WAN", "Security", "Networking"],
  },
];

function ProjectCard({ p }) {
  const Card = p.href ? "a" : "div";
  const linkProps = p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {};
  return (
    <Card
      {...linkProps}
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
        {p.href ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-green" />
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>
    </Card>
  );
}

function Group({ dir, note, items }) {
  return (
    <div>
      <p className="mb-3 text-sm">
        <span className="text-green">{dir}</span>
        <span className="text-zinc-600">&nbsp;# {note}</span>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-8">
      <SectionHeader
        cmd="ls ~/projects"
        comment={`${products.length + clientWork.length} entries`}
      />
      <div className="space-y-8">
        <Group
          dir="products/"
          note="built and run by Singularity Box"
          items={products}
        />
        <Group
          dir="client-work/"
          note="contractor & consulting"
          items={clientWork}
        />
      </div>
    </section>
  );
}
