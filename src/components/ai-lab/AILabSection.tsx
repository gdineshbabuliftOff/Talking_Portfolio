import { SectionHeader } from "@/components/ui/SectionHeader";
import { AILab } from "./AILab";

export function AILabSection() {
  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="relative overflow-hidden bg-void py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_35%_at_80%_30%,rgb(146_92_255/0.12),transparent_70%),radial-gradient(35%_30%_at_10%_80%,rgb(56_217_249/0.08),transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeader
          id="ai-lab-title"
          index="07"
          label="AI Lab"
          title="Inside the"
          accent="machine."
          intro="A working look at how I structure LLM features: understand the input, retrieve the right knowledge, construct the prompt, generate, and ground the answer. Ask it about my work."
        />
        <AILab />
      </div>
    </section>
  );
}
