import Header from "@/components/Header";
import ScrollFooter from "@/components/ScrollFooter";
import Starfield from "@/components/ui/Starfield";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Products from "@/components/Products";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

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
          <Products />
          <Certifications />
          <Education />
          <Contact />
        </div>
      </main>
      <ScrollFooter />
    </>
  );
}
