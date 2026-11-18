"use client";

import { useEffect, useState } from "react";
import { ArrowRight, FolderGit2 } from "lucide-react";

const COMMAND = "whoami";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        clearInterval(id);
        setTimeout(() => setDone(true), 250);
      }
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="pb-8 pt-12 sm:pt-16">
      <div className="win shadow-2xl">
        <div className="win-bar">
          <span className="dot bg-[#ff5f57]" />
          <span className="dot bg-[#febc2e]" />
          <span className="dot bg-[#28c840]" />
          <span className="ml-2 text-xs text-zinc-500">~/dennys — zsh</span>
        </div>

        <div className="p-6 text-sm leading-relaxed sm:p-10">
          {/* command line */}
          <p className="text-zinc-400">
            <span className="prompt">dennys@singularity</span>
            <span className="text-zinc-600">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-zinc-600">$ </span>
            <span className="text-zinc-100">{typed}</span>
            {!done && <span className="cursor" />}
          </p>

          {/* output */}
          {done && (
            <div className="animate-fade-up">
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-green">
                Dennys Cedeño
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-white text-glow sm:text-6xl">
                DevOps, Network
                <br />
                &amp; AI Engineer<span className="text-green glow-soft">.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
                I design, build and operate modern products and the
                infrastructure behind them — networking, cloud, security,
                software and AI agents. Certified, hands-on, end to end.
              </p>

              <p className="mt-6 text-zinc-400">
                <span className="prompt">dennys@singularity</span>
                <span className="text-zinc-600">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-zinc-600">$ </span>
                <span className="text-zinc-100">./explore</span>
                <span className="cursor" />
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#projects" className="btn-term">
                  <FolderGit2 className="h-4 w-4" />
                  view projects
                </a>
                <a href="#contact" className="btn-ghost">
                  contact me
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
