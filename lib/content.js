// All portfolio copy in one place; components only lay it out.
// Facts: the company site (thesingularitybox.com) wins, the CV fills the gaps (2026-12-12).
// Never add a phone number, home location, dates or a CV link here (see tests/content.test.mjs).

export const person = {
  name: "Dennys Cedeño",
  title: "DevOps · Cloud & Security Engineer (DevSecOps)",
  subtitle: "AWS & Azure · AI Automation",
  status: "Available for contract work",
  summary:
    "I design, automate and secure production infrastructure on AWS and Azure. Over 5 years I have run CI/CD, security remediation and cost optimization for enterprise clients in healthcare and education, and I currently manage 20–30+ production servers. I also build AI-powered systems and the infrastructure that keeps them reliable.",
  photo: { src: "/photo/dennys-transparent.png", alt: "Portrait of Dennys Cedeño" },
  email: "dennys@thesingularitybox.com",
};

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dcedenor/", icon: "Linkedin" },
  { label: "GitHub", href: "https://github.com/dennys9415", icon: "Github" },
  { label: "Instagram", href: "https://www.instagram.com/singularity_box/", icon: "Instagram" },
  { label: "Singularity Box", href: "https://www.thesingularitybox.com", icon: "Globe" },
];

export const nav = [
  { label: "Experience", href: "#work" },
  { label: "Products", href: "#products" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const highlights = [
  { value: "5+", label: "Years in DevOps & infrastructure" },
  { value: "20–30+", label: "Production servers managed" },
  { value: "40%", label: "Lower infra cost after migration" },
  { value: "99.9%", label: "Uptime on a VoIP backbone" },
];

export const skills = [
  { group: "DevOps & Automation", items: ["Jenkins", "Docker", "Kubernetes", "Terraform", "Ansible", "Coolify", "GitHub Actions", "CI/CD", "GitOps"] },
  { group: "Cloud Platforms", items: ["AWS", "Microsoft Azure", "Cloudflare", "Linode"] },
  { group: "Security (DevSecOps)", items: ["Vulnerability assessment & remediation", "EOL server migration", "Security audits", "Orca Security", "Qualys", "HexStrike", "Hardening"] },
  { group: "Monitoring & Observability", items: ["Grafana", "Prometheus", "Kibana", "ELK Stack", "OpenTelemetry"] },
  { group: "Programming & Scripting", items: ["Python", "Bash", "PHP", "JavaScript / TypeScript", "Node.js", "React", "Rust", "Swift"] },
  { group: "Networking", items: ["Cisco", "Fortinet", "SD-WAN", "MPLS", "OSPF", "BGP", "EIGRP", "VPNs", "VLANs"] },
  { group: "Databases & APIs", items: ["PostgreSQL", "MySQL", "MongoDB", "REST APIs"] },
  { group: "AI & Automation", items: ["OpenAI APIs", "Claude", "Ollama", "DeepSeek", "n8n", "Local LLMs", "AI agents", "Prompt engineering"] },
  { group: "Cloud Cost / FinOps", items: ["Cost monitoring", "Resource optimization", "Spend reduction"] },
];

export const experience = [
  {
    org: "Singularity Box",
    role: "Founder & Lead Engineer",
    points: [
      "Design, deploy and operate full stacks for startups and companies: cloud, DevOps, networking, security and AI.",
      "Build our own products: Orbit, Signalix, Sinapsis and GraphNova.",
    ],
  },
  {
    org: "LCube Studios",
    role: "DevOps, Cloud & Security Engineer (Contractor)",
    points: [
      "Manage and secure 20–30+ production servers with high availability, monitoring and compliance.",
      "Built automated CI/CD pipelines with Jenkins and Docker.",
      "Cut cloud and operating costs through resource optimization and spend management.",
      "Monitoring and alerting with Grafana and Prometheus.",
      "AI-powered automation workflows with OpenAI, Claude, Ollama, DeepSeek and n8n.",
    ],
    clients: [
      { name: "Kaplan", points: ["Led cybersecurity remediation: patched vulnerabilities and migrated end-of-life servers.", "Vulnerability assessments and security audits with Orca Security and Qualys on platforms handling sensitive education and customer data."] },
      { name: "Giving Gap", points: ["Managed and optimized Azure infrastructure; role-based access control, database configuration and workflow automation with custom APIs and Zapier."] },
      { name: "HeyBob", points: ["Building an AI-powered iOS app that analyzes, searches and summarizes medical research for doctors."] },
      { name: "AMA", points: ["End-to-end delivery: infrastructure migration, Coolify deployment, database design, APIs and a companion iOS app."] },
    ],
  },
  {
    org: "Slingshot",
    role: "Systems Architecture & Security Engineer (Contractor)",
    points: [
      "Architected and maintain the VoIP infrastructure for secure communications.",
      "Full infrastructure and security audits, with diagrams and documentation.",
      "Custom web scraping APIs in Python for real-time data extraction.",
      "Helped deploy an audio-to-text transcription application.",
    ],
  },
  {
    org: "Crypto Repair",
    role: "DevOps Engineer / Network Administrator",
    points: [
      "CI/CD pipelines and Docker-based deployment automation.",
      "Production availability, monitoring and security across cloud environments; APIs, SDKs and third-party integrations.",
    ],
  },
  {
    org: "Skytechnosa",
    role: "NOC/SOC Engineer",
    points: [
      "Monitored and managed enterprise networks for major banks and corporations across Ecuador.",
      "Supported 1,000+ network devices (routers, switches, VPNs, firewalls, IPS) with Fortinet centralized management.",
    ],
  },
  {
    org: "CNT",
    role: "Technical Support",
    points: ["Nationwide technical support for one of Ecuador's largest telecom providers: networking, connectivity and satellite."],
  },
];

const site = "https://www.thesingularitybox.com/projects/";
export const products = [
  { slug: "orbit", name: "Orbit", label: "Personal AI agents", line: "A personal-agent iPhone app for the AI you run on your own servers." },
  { slug: "signalix", name: "Signalix", label: "Secure communications", line: "Private, end-to-end encrypted messaging and calling you can host yourself." },
  { slug: "sinapsis", name: "Sinapsis", label: "Company second brain", line: "Ask anything and get answers with sources from the apps your team already uses." },
  { slug: "graphnova", name: "GraphNova", label: "Architecture diagrams", line: "Living architecture maps, with Claude drafting the changes and people approving them." },
].map((p) => ({ ...p, href: site + p.slug }));

export const certifications = [
  { issuer: "Microsoft", name: "DevOps Engineer Expert" },
  { issuer: "Microsoft", name: "Azure Administrator Associate" },
  { issuer: "Microsoft", name: "Azure Developer Associate" },
  { issuer: "Microsoft", name: "Azure Fundamentals" },
  { issuer: "AWS", name: "Certified Cloud Practitioner" },
  { issuer: "Cisco", name: "CCNA" },
  { issuer: "Fortinet", name: "NSE 1, 2, 3 Network Security Associate" },
];

export const education = {
  degree: "Bachelor's in Electronic & Telecommunications Engineering",
  school: "Universidad Politécnica Salesiana, Ecuador",
};

export const languages = ["Spanish: native", "English: professional"];

// Editorial direction (proto/editorial): positioning statement, short story and a numbered track record.
export const editorial = {
  statement: ["I build infrastructure", "nobody breaks into", "and nothing takes down."],
  intro:
    "DevOps, cloud and security engineer. For 5+ years I've hardened, automated and kept online the platforms behind healthcare, education and telecom companies on AWS and Azure: locked down, monitored around the clock, and still running when everything else is under pressure.",
  story: [
    "I started in networks: NOC and SOC work for banks and large companies, more than a thousand devices, where a mistake is visible to everyone. That is where I learned to build things that don't page anyone at night.",
    "Today I design, automate and secure cloud platforms for enterprise clients through LCube Studios and my own company, Singularity Box: CI/CD, migrations, security remediation, monitoring, and the AI systems that now run on top of it all.",
  ],
  pull: "Locked down. Always on. Built to hold.",
  record: [
    {
      n: "01",
      title: ["Security remediation", "at enterprise scale"],
      lead: "Led the cybersecurity remediation for Kaplan's platforms: patched vulnerabilities and moved end-of-life servers to supported systems.",
      body: "Audits with Orca Security and Qualys on applications that handle sensitive education and customer data, then monitoring and compliance practices so the platform stays clean after the fix.",
    },
    {
      n: "02",
      title: ["Cloud migration", "that pays for itself"],
      lead: "Moved a client's services to a self-hosted container platform with automated CI/CD: 40% lower infrastructure cost.",
      body: "Containers, pipelines and monitoring built in from the start, so deploys went from hours of manual work to minutes, and every environment matches the last.",
    },
    {
      n: "03",
      title: ["Communications", "that stay up"],
      lead: "Architected and run Slingshot's VoIP infrastructure for secure business calling: 99.9% uptime.",
      body: "Full infrastructure and security audits with diagrams and documentation, plus Python scraping APIs that feed real-time data into the rest of the business.",
    },
    {
      n: "04",
      title: ["AI systems", "with real infrastructure"],
      lead: "Built AI-powered automation with OpenAI, Claude, Ollama, DeepSeek and n8n, and an AI iOS app that helps doctors search and summarize medical research.",
      body: "The model is the easy part. Hosting it, securing it and keeping it reliable once the demo is over is the work, and it's the part I'm good at.",
    },
  ],
  workedWith: ["Kaplan", "Slingshot", "LCube Studios", "Giving Gap", "Crypto Repair", "Skytechnosa"],
  close: ["Need infrastructure", "that holds?"],
};
