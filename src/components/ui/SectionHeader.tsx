import { Reveal, SplitReveal } from "@/components/animations/Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  accent?: string;
  intro?: string;
  id: string;
};

/** Editorial section header: numbered label, large split-reveal title with a serif accent line. */
export function SectionHeader({ index, label, title, accent, intro, id }: Props) {
  return (
    <header className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-cyan">{index}</span>
          <span className="h-px w-10 bg-line" aria-hidden="true" />
          {label}
        </p>
        <h2 id={id} aria-label={accent ? `${title} ${accent}` : title} className="mt-6 text-[clamp(2.6rem,7vw,6.5rem)] display">
          <SplitReveal as="span" text={title} className="block" />
          {accent ? (
            <SplitReveal
              as="span"
              text={accent}
              className="block font-serif font-normal italic tracking-[-0.02em] text-mist"
            />
          ) : null}
        </h2>
      </div>
      {intro ? (
        <Reveal className="md:col-span-4 md:pb-3" delay={0.15}>
          <p className="max-w-md text-base leading-relaxed text-mist md:text-lg">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
