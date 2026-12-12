import Header from "@/components/Header";
import ScrollFooter from "@/components/ScrollFooter";
import Section from "@/components/Section";
import Starfield from "@/components/ui/Starfield";
import { person } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="relative">
        <Starfield />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-12">
          <section id="hero" data-section className="pb-16 pt-32 md:pt-40">
            <h1 className="font-display text-5xl">{person.name}</h1>
          </section>
          <section id="highlights" data-section />
          <Section id="about" label="What I do" title="Infrastructure that ships, scales and stays secure." />
          <Section id="work" label="Experience" title="Where I've worked" />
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
