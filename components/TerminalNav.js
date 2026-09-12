const links = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];

export default function TerminalNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-term-border bg-term-bg/80 backdrop-blur-md">
      <div className="container-x flex h-12 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="dot bg-[#ff5f57]" />
          <span className="dot bg-[#febc2e]" />
          <span className="dot bg-[#28c840]" />
          <span className="ml-3 hidden text-xs text-zinc-500 sm:inline">
            dennys@singularity: ~
          </span>
        </div>

        <nav className="flex items-center gap-4 text-xs sm:gap-6 sm:text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-zinc-500 transition hover:text-green"
            >
              <span className="text-green/60">./</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
