import { Parallax } from "@/components/animations/Parallax";
import { Reveal, SplitReveal } from "@/components/animations/Reveal";
import { about, education, profile } from "@/data/profile";
import { roles } from "@/data/experience";

export function About() {
  const role = roles[0];
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-void py-28 md:py-44">
      {/* Layered background word */}
      <Parallax x speed={0.5} className="pointer-events-none absolute left-0 top-16 select-none whitespace-nowrap" >
        <span aria-hidden="true" className="text-[clamp(7rem,22vw,22rem)] display text-transparent [-webkit-text-stroke:1px_rgb(245_247_250/0.06)]">
          ENGINEER · BUILDER · ENGINEER
        </span>
      </Parallax>

      <div className="container-x relative">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-cyan">02</span>
          <span className="h-px w-10 bg-line" aria-hidden="true" />
          About — My story
        </p>
        <h2 id="about-title" className="sr-only">About me</h2>

        <div className="mt-12 space-y-10 md:mt-16">
          {about.story.map((para, i) => (
            <SplitReveal
              key={i}
              text={para}
              scrub
              className={
                i === 0
                  ? "max-w-6xl text-[clamp(2rem,5.2vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]"
                  : "max-w-5xl text-[clamp(1.35rem,2.8vw,2.4rem)] leading-[1.2] tracking-[-0.02em] text-snow/90"
              }
            />
          ))}
        </div>

        <div className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-32 md:grid-cols-12">
          <Reveal className="bg-void p-8 md:col-span-4 md:p-10">
            <p className="eyebrow">Experience</p>
            <p className="mt-6 text-[clamp(4rem,9vw,7rem)] display">
              2.5<span className="text-cyan">+</span>
            </p>
            <p className="mt-2 text-mist">years building production software at {role.company}, since {role.start}.</p>
            <p className="mt-6 text-sm text-dim">{role.contributions[0].value} {role.contributions[0].label}.</p>
          </Reveal>

          <div className="bg-void p-8 md:col-span-8 md:p-10">
            <p className="eyebrow">Areas of specialization</p>
            <Reveal stagger={0.08} className="mt-6 grid gap-6 sm:grid-cols-2">
              {about.specializations.map((s, i) => (
                <div key={s.title} className="border-t border-line pt-5">
                  <p className="font-mono text-xs text-cyan">0{i + 1}</p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{s.detail}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal className="bg-void p-8 md:col-span-7 md:p-10">
            <p className="eyebrow">Engineering philosophy</p>
            <p className="mt-6 font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] italic leading-snug text-snow/90">
              {about.philosophy}
            </p>
          </Reveal>

          <Reveal className="bg-void p-8 md:col-span-5 md:p-10" delay={0.1}>
            <p className="eyebrow">Currently curious about</p>
            <ul className="mt-6 space-y-3">
              {about.interests.map((it) => (
                <li key={it} className="flex gap-3 text-mist">
                  <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-cyan" />
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bg-void p-8 md:col-span-12 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <p className="eyebrow">Education</p>
              <ul className="grid flex-1 gap-6 md:max-w-3xl md:grid-cols-2">
                {education.map((e) => (
                  <li key={e.institution}>
                    <p className="font-mono text-xs text-dim">{e.period}</p>
                    <p className="mt-1 font-medium">{e.degree}</p>
                    <p className="text-sm text-mist">
                      {e.institution} · {e.score}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="sr-only">
          {profile.name} is a {profile.title} based in {profile.location}.
        </p>
      </div>
    </section>
  );
}
