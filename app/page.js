import Header from "@/components/Header";
import ScrollFooter from "@/components/ScrollFooter";
import Section from "@/components/Section";
import Starfield from "@/components/ui/Starfield";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="relative overflow-x-clip">
        <Starfield />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-12">
          <Hero />
          <Highlights />
          <About />
          <Experience />
          <Section id="products" label="Products" title="What I'm building" />
          <Section id="certifications" label="Certifications" title="Certified" />
          <Section id="education" label="Education" title="Education & languages" />
          <Section id="contact" label="Contact" title="Let's work together" />
        </div>
      </main>
      <ScrollFooter />
    </>
  );
}
