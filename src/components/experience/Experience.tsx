import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { roles } from "@/data/experience";
import { TimelineProgress } from "./TimelineProgress";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-void py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="04"
          label="Professional journey"
          title="One company,"
          accent="seven disciplines."
          intro="My time at LiftOff LLC has taken me across the full stack — from pixels and performance to services, data, cloud and AI."
        />

        {roles.map((role) => (
          <article key={role.company} className="mt-16 md:mt-24">
            <Reveal className="panel relative overflow-hidden p-6 md:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-electric/20 blur-3xl" />
              <div className="relative grid gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="font-mono text-xs tracking-[0.2em] text-cyan">
                    {role.start.toUpperCase()} — {role.end.toUpperCase()}
                  </p>
                  <h3 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] display">{role.company}</h3>
                  <p className="mt-2 text-lg text-snow/90">{role.role}</p>
                  <p className="text-sm text-dim">{role.location}</p>
                  <p className="mt-6 max-w-xl leading-relaxed text-mist">{role.overview}</p>
                </div>
                <dl className="grid gap-px self-end overflow-hidden rounded-xl border border-line bg-line md:col-span-5">
                  {role.contributions.map((c) => (
                    <div key={c.value} className="flex items-baseline gap-4 bg-navy/80 p-4">
                      <dt className="sr-only">{c.label}</dt>
                      <dd className="w-24 shrink-0 text-3xl display text-snow">{c.value}</dd>
                      <dd className="text-sm text-mist">{c.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <div className="relative mt-16 md:mt-24">
              <div aria-hidden="true" className="absolute left-[7px] top-0 h-full w-px bg-line md:left-[calc(25%+7px)]" />
              <TimelineProgress />
              <ol className="space-y-14 md:space-y-20">
              {role.chapters.map((ch, i) => (
                <li key={ch.discipline} className="relative grid gap-4 pl-10 md:grid-cols-4 md:gap-0 md:pl-0">
                  <div className="md:pr-12 md:text-right">
                    <p className="font-mono text-xs text-dim">CHAPTER {String(i + 1).padStart(2, "0")}</p>
                  </div>
                  <span
                    data-marker
                    aria-hidden="true"
                    className="group absolute left-0 top-0.5 grid size-[15px] place-items-center rounded-full border border-line bg-void transition-colors duration-500 md:left-[25%] [&.is-lit]:border-cyan"
                  >
                    <span className="size-[5px] rounded-full bg-dim transition-colors duration-500 group-[.is-lit]:bg-cyan" />
                  </span>
                  <Reveal className="md:col-span-3 md:pl-14">
                    <h4 className="text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.03em]">{ch.discipline}</h4>
                    <p className="mt-1 font-serif text-lg italic text-mist">{ch.summary}</p>
                    <ul className="mt-5 max-w-2xl space-y-3">
                      {ch.points.map((p) => (
                        <li key={p} className="flex gap-3 leading-relaxed text-snow/85">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-cyan" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {ch.stack.map((s) => (
                        <li key={s} className="chip">{s}</li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
