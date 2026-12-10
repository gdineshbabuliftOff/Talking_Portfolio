import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { focusItems } from "@/data/focus";

export function CurrentFocus() {
  const tags = focusItems.flatMap((f) => f.tags);
  return (
    <section id="focus" aria-labelledby="focus-title" className="relative overflow-hidden bg-void py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="focus-title"
          index="09"
          label="Current focus"
          title="What I'm"
          accent="exploring now."
          intro="The areas I'm deliberately going deeper on this year."
        />

        <Reveal as="ul" stagger={0.06} className="mt-16 border-t border-line md:mt-20">
          {focusItems.map((f, i) => (
            <li key={f.title} className="group relative border-b border-line">
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-electric/10 via-cyan/5 to-transparent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <div className="relative grid gap-3 py-7 md:grid-cols-12 md:items-center md:gap-6 md:py-9">
                <span className="font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.035em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 md:col-span-5">
                  {f.title}
                </h3>
                <p className="text-mist md:col-span-4">{f.detail}</p>
                <ul className="flex flex-wrap gap-1.5 md:col-span-2 md:justify-end" aria-label="Topics">
                  {f.tags.map((t) => (
                    <li key={t} className="chip text-[0.65rem] transition-colors group-hover:border-cyan/40 group-hover:text-snow">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </Reveal>
      </div>

      <div aria-hidden="true" className="mt-20 overflow-hidden border-y border-line py-5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-sm tracking-[0.2em] text-dim">
          {[...tags, ...tags].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t.toUpperCase()} <span className="text-cyan">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
