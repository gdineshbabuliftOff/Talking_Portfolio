import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { TiltFrame } from "./TiltFrame";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-void py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="05"
          label="Featured projects"
          title="Engineering,"
          accent="in production."
          intro="Four products I helped build — commerce, conversational AI, enterprise tooling and a no-code builder. Each has a case study covering the problem, my role, the architecture and the decisions behind it."
        />

        <ol className="mt-20 space-y-8 md:mt-28 md:space-y-0">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className="md:sticky md:pb-[12vh]"
              style={{ top: `calc(6rem + ${i * 1.5}rem)` }}
            >
              <article
                aria-labelledby={`project-${p.slug}`}
                className="group relative overflow-hidden rounded-[1.6rem] border border-line bg-[linear-gradient(160deg,#111827_0%,#0B1020_55%,#07080D_100%)] shadow-[0_-30px_80px_-40px_rgb(0_0_0/0.9)]"
              >
                <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-28 size-96 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-45" style={{ background: p.accent }} />
                <div className="relative grid gap-8 p-5 md:grid-cols-12 md:gap-10 md:p-10">
                  <div className="flex flex-col md:col-span-5">
                    <div className="flex items-center justify-between font-mono text-xs text-dim">
                      <span>PROJECT {p.index}</span>
                      <span className="chip" style={{ borderColor: `${p.accent}55`, color: p.accent }}>
                        {p.status}
                      </span>
                    </div>
                    <h3 id={`project-${p.slug}`} className="mt-8 text-[clamp(2.6rem,6vw,5.5rem)] display">
                      {p.name}
                    </h3>
                    <p className="mt-2 font-serif text-xl italic text-mist">{p.category}</p>
                    <p className="mt-6 leading-relaxed text-snow/85">{p.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                      {p.technologies.slice(0, 7).map((t) => (
                        <li key={t} className="chip">{t}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="inline-flex items-center gap-3 border-b border-line pb-1 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
                      >
                        Read the case study
                        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        <span className="sr-only">: {p.name}</span>
                      </Link>
                    </div>
                  </div>
                  <div className="aspect-[16/11] md:col-span-7 md:aspect-auto md:min-h-[440px]">
                    <TiltFrame accent={p.accent}>
                      <ProjectVisual project={p} />
                    </TiltFrame>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 text-center text-sm text-dim md:mt-4">
          Client work is described from my résumé only; source code and screens stay private.
        </Reveal>
      </div>
    </section>
  );
}
