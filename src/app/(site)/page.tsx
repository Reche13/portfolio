import { Contact } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { TopoMist } from "@/components/portfolio/TopoMist";

export default function Home() {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-paper text-ink">
      <TopoMist
        intensity={1}
        className="topo-field topo-field-landing"
      />
      <div className="topo-veil topo-veil-landing" />
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}
