import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArchitectureExplorer } from "./ArchitectureExplorer";

export function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="relative border-y border-line bg-navy/50 py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="architecture-title"
          index="06"
          label="Engineering architecture"
          title="How I build"
          accent="from screen to storage."
          intro="A request travels through clear layers, and every branch has one job. Select a component to see its responsibility, or switch to a real project to see which parts it uses."
        />
        <ArchitectureExplorer />
      </div>
    </section>
  );
}
