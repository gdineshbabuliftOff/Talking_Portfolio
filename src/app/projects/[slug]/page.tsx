import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { Footer } from "@/components/layout/Footer";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { TiltFrame } from "@/components/projects/TiltFrame";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Case study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} — Case study · ${profile.name}`, description: project.summary, url: `/projects/${project.slug}` },
  };
}

function Block({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-cyan">{index}</p>
        <h2 className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/75 backdrop-blur-xl">
        <nav aria-label="Case study" className="container-x flex h-16 items-center justify-between">
          <Link href="/#projects" className="flex items-center gap-2 text-sm text-mist transition-colors hover:text-snow">
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>
          <span className="font-mono text-xs text-dim">CASE STUDY {project.index} / {String(projects.length).padStart(2, "0")}</span>
        </nav>
      </header>

      <main id="main" className="bg-void pt-16">
        <article>
          <section className="relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{ background: project.accent }} />
            <div className="container-x relative pb-16 pt-16 md:pb-24 md:pt-24">
              <p className="eyebrow">
                {project.category} · <span style={{ color: project.accent }}>{project.status}</span>
              </p>
              <h1 className="mt-6 text-[clamp(3.5rem,12vw,11rem)] display">{project.name}</h1>
              <p className="mt-6 max-w-3xl font-serif text-[clamp(1.4rem,2.6vw,2.2rem)] italic leading-snug text-snow/85">{project.overview}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                {project.technologies.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
              {project.liveUrl || project.githubUrl ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="chip text-snow hover:border-cyan">
                      Live project <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="chip text-snow hover:border-cyan">
                      Source on GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
            <div className="container-x">
              <div className="aspect-[16/10] md:aspect-[16/8]">
                <TiltFrame accent={project.accent}>
                  <ProjectVisual project={project} />
                </TiltFrame>
              </div>
            </div>
          </section>

          <div className="container-x py-16 md:py-24">
            <Block index="01" title="Overview">
              <p className="text-lg leading-relaxed text-snow/85">{project.summary}</p>
              {project.confidentialityNote ? <p className="mt-4 text-sm text-dim">{project.confidentialityNote}</p> : null}
            </Block>

            <Block index="02" title="The problem">
              <p className="text-lg leading-relaxed text-snow/85">{project.problem}</p>
            </Block>

            <Block index="03" title="My role">
              <p className="text-lg leading-relaxed text-snow/85">{project.role}</p>
              <ul className="mt-6 space-y-3">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-3 text-mist">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-cyan" />
                    {c}
                  </li>
                ))}
              </ul>
            </Block>

            <Block index="04" title="Technical architecture">
              <ol className="grid gap-3">
                {project.architecture.map((layer, li) => (
                  <li key={layer.layer} className="relative">
                    <div className="panel grid gap-3 p-5 sm:grid-cols-4 sm:items-center">
                      <p className="font-mono text-xs tracking-[0.15em] text-dim">
                        <span style={{ color: project.accent }}>L{li + 1}</span> · {layer.layer.toUpperCase()}
                      </p>
                      <ul className="flex flex-wrap gap-2 sm:col-span-3">
                        {layer.items.map((item) => (
                          <li key={item} className="rounded-lg border border-line bg-void/60 px-3 py-1.5 text-sm">{item}</li>
                        ))}
                      </ul>
                    </div>
                    {li < project.architecture.length - 1 ? (
                      <span aria-hidden="true" className="mx-auto block h-3 w-px bg-gradient-to-b from-cyan to-transparent" />
                    ) : null}
                  </li>
                ))}
              </ol>
            </Block>

            <Block index="05" title="Challenges & solutions">
              <ol className="space-y-6">
                {project.challenges.map((c, ci) => (
                  <li key={c.challenge} className="grid gap-3 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <p className="font-mono text-[0.62rem] tracking-[0.15em] text-dim">CHALLENGE {ci + 1}</p>
                      <p className="mt-1 text-snow">{c.challenge}</p>
                    </div>
                    <div className="border-l border-line pl-4 sm:pl-6">
                      <p className="font-mono text-[0.62rem] tracking-[0.15em] text-cyan">SOLUTION</p>
                      <p className="mt-1 text-mist">{c.solution}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block index="06" title="Links">
              <p className="text-mist">
                {project.liveUrl || project.githubUrl
                  ? "See the links above."
                  : "This is private client work, so there is no public repository or demo link. I'm happy to walk through the engineering in a conversation."}
              </p>
            </Block>
          </div>

          <Link href={`/projects/${next.slug}`} className="group block border-t border-line">
            <div className="container-x flex items-center justify-between py-14 md:py-20">
              <div>
                <p className="eyebrow">Next case study</p>
                <p className="mt-3 text-[clamp(2.5rem,8vw,7rem)] display transition-colors group-hover:text-cyan">{next.name}</p>
              </div>
              <ArrowRight className="size-10 text-dim transition-transform duration-500 group-hover:translate-x-2 group-hover:text-cyan md:size-16" aria-hidden="true" />
            </div>
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
