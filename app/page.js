import Header from "@/components/editorial/Header";
import { Hero, Story, Record, Proof, Close } from "@/components/editorial/Sections";
import ScrollFX from "@/components/editorial/ScrollFX";

// Editorial direction (proto/editorial), inspired by the structure of luismunoz.xyz in the Singularity Box palette.
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Story />
        <Record />
        <Proof />
        <Close />
      </main>
      <ScrollFX />
    </>
  );
}
