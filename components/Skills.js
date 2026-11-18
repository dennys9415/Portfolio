import SectionHeader from "@/components/SectionHeader";
import {
  Network,
  Cloud,
  GitBranch,
  ShieldCheck,
  Activity,
  Bot,
  Server,
  AppWindow,
  Database,
} from "lucide-react";

const groups = [
  {
    icon: Network,
    dir: "networking/",
    items: ["Cisco", "SD-WAN", "OSPF", "BGP", "EIGRP", "Wi-Fi"],
  },
  {
    icon: Cloud,
    dir: "cloud/",
    items: ["AWS", "Microsoft Azure", "Linode", "Cloudflare"],
  },
  {
    icon: GitBranch,
    dir: "devops/",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Jenkins",
      "Ansible",
      "Terraform",
      "GitHub Actions",
      "Coolify",
    ],
  },
  {
    icon: ShieldCheck,
    dir: "security/",
    items: [
      "Fortinet",
      "Qualys",
      "Orca Security",
      "Pentesting & audits",
      "Hardening",
      "Keycloak / SSO",
    ],
  },
  {
    icon: Activity,
    dir: "monitoring/",
    items: ["Grafana", "Prometheus", "Kibana", "Splunk"],
  },
  {
    icon: Bot,
    dir: "ai/",
    items: [
      "Claude API & Claude Code",
      "AI agents",
      "RAG / GraphRAG",
      "Ollama (local LLMs)",
      "OpenAI-compatible APIs",
      "Whisper",
    ],
  },
  {
    icon: Server,
    dir: "backend/",
    items: ["Python", "FastAPI", "Node.js", "NestJS", "PHP", "Bash", "REST & WebSocket APIs"],
  },
  {
    icon: AppWindow,
    dir: "apps/",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Native / Expo",
      "Swift / SwiftUI",
      "Tauri",
    ],
  },
  {
    icon: Database,
    dir: "data-and-voip/",
    items: ["PostgreSQL", "MySQL", "Neo4j", "S3 / MinIO", "Asterisk VoIP", "WebRTC"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <SectionHeader cmd="ls ~/skills" comment={`${groups.length} directories`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ icon: Icon, dir, items }) => (
          <div key={dir} className="win p-5">
            <div className="flex items-center gap-2 text-green">
              <Icon className="h-4 w-4" strokeWidth={1.8} />
              <span className="text-sm">{dir}</span>
            </div>
            <ul className="mt-4 space-y-1.5">
              {items.map((it) => (
                <li key={it} className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="text-green/60">›</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
