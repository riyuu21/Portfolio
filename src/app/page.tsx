import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Philosophy } from "@/components/sections/Philosophy";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="content">
      <Hero />
      <About />
      <Philosophy />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
    </main>
  );
}
