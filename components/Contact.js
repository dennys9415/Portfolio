import SectionHeader from "@/components/SectionHeader";
import { Mail, Globe, Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "email",
    value: "dennys@thesingularitybox.com",
    href: "mailto:dennys@thesingularitybox.com",
  },
  {
    icon: Globe,
    label: "company",
    value: "thesingularitybox.com",
    href: "https://thesingularitybox.com",
  },
  {
    icon: Github,
    label: "github",
    value: "github.com/dennys9415",
    href: "https://github.com/dennys9415",
  },
  {
    icon: Linkedin,
    label: "linkedin",
    value: "linkedin.com/in/dcedenor",
    href: "https://www.linkedin.com/in/dcedenor/",
  },
  {
    icon: Instagram,
    label: "instagram",
    value: "@singularity_box",
    href: "https://www.instagram.com/singularity_box/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <SectionHeader cmd="./contact.sh" />
      <div className="win">
        <div className="win-bar">
          <span className="dot bg-[#ff5f57]" />
          <span className="dot bg-[#febc2e]" />
          <span className="dot bg-[#28c840]" />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm text-zinc-400">
            <span className="prompt">$</span> echo &quot;Let&apos;s build
            something.&quot;
          </p>
          <p className="mt-2 text-lg text-white">
            Open to freelance, collaborations and interesting problems.
          </p>

          <div className="mt-6 space-y-3">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-md border border-term-border bg-white/[0.02] px-4 py-3 text-sm transition hover:border-green/40"
              >
                <Icon className="h-4 w-4 text-green" strokeWidth={1.8} />
                <span className="w-20 text-zinc-500">{label}</span>
                <span className="text-zinc-200 group-hover:text-green">{value}</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-zinc-600 transition group-hover:text-green" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
