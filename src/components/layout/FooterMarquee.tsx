/** Slow, oversized name marquee. Decorative; hidden from assistive tech. */
export function FooterMarquee({ text }: { text: string }) {
  const run = text.repeat(3);
  return (
    <div aria-hidden="true" className="select-none overflow-hidden border-b border-line py-8 md:py-12">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((k) => (
          <span key={k} className="pr-8 text-[clamp(3.5rem,11vw,10rem)] display text-transparent [-webkit-text-stroke:1px_rgb(245_247_250/0.18)]">
            {run}
          </span>
        ))}
      </div>
    </div>
  );
}
