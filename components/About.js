import SectionHeader from "@/components/SectionHeader";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <SectionHeader cmd="cat about.md" />
      <div className="win">
        <div className="win-bar">
          <span className="cmd-green">about.md</span>
        </div>
        <div className="space-y-4 p-6 text-[15px] leading-relaxed text-zinc-300 sm:p-8">
          <p>
            <span className="text-green"># Hi, I&apos;m Dennys Cedeño.</span>
          </p>
          <p>
            I&apos;m a <span className="text-white">telecommunications and DevOps engineer</span>{" "}
            with extensive experience in networking, programming, cybersecurity,
            server administration and cloud solutions (AWS, Azure).
          </p>
          <p>
            Certified across multiple platforms, I design, implement and maintain
            robust technological infrastructures — an expert in Docker,
            WebSockets, web application development and Linux environments. I
            build and operate things end to end, from the network layer to the
            application and AI layer.
          </p>
          <p>
            I&apos;m also the founder of{" "}
            <a
              href="https://thesingularitybox.com"
              target="_blank"
              rel="noreferrer"
              className="text-green underline decoration-green/40 underline-offset-4 hover:decoration-green"
            >
              Singularity Box
            </a>
            , where I bring all of this together to build the best projects for
            startups and companies.
          </p>
        </div>
      </div>
    </section>
  );
}
