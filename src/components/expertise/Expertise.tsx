import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechUniverse } from "./TechUniverse";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative bg-navy/40 py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_45%,rgb(79_140_255/0.08),transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeader
          id="expertise-title"
          index="03"
          label="Technical expertise"
          title="A technology"
          accent="universe, connected."
          intro="Every tool sits in orbit around one goal: shipping complete products. Hover or select a technology to see where it shows up in my work and what it connects to."
        />
        <TechUniverse />
      </div>
    </section>
  );
}
