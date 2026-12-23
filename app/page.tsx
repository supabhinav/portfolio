import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { About } from "@/components/sections/About";
import { Research } from "@/components/sections/Research";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { OtherWork } from "@/components/sections/OtherWork";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { GitHub } from "@/components/sections/GitHub";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <About />
      <Research />
      <Process />
      <Projects />
      <OtherWork />
      <Skills />
      <Journey />
      <GitHub />
      <Contact />
    </>
  );
}
