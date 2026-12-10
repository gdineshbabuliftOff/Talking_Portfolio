import { ArrowDownRight, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { HeroVisual } from "./HeroVisual";

/** CSS-driven entrance so the headline paints immediately (good LCP) and animates without waiting for JS. */
const rise = "inline-block translate-y-[110%] animate-[hero-rise_1.4s_var(--ease-out-expo)_forwards]";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void">
      <style>{`
        @keyframes hero-rise { to { transform: translateY(0); } }
        @keyframes hero-fade { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes hero-glow { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 animate-[hero-glow_2.4s_ease-out_both] bg-[radial-gradient(60%_55%_at_70%_40%,rgb(79_140_255/0.18),transparent_70%),radial-gradient(40%_40%_at_85%_80%,rgb(146_92_255/0.14),transparent_70%),linear-gradient(180deg,#07080D_0%,#0B1020_100%)]" />
      <div className="absolute inset-0 -z-10 animate-[hero-glow_3s_0.3s_ease-out_both]">
        <HeroVisual />
      </div>
      {/* Readability scrims */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_8_13/0.85)_0%,rgb(7_8_13/0.35)_45%,transparent_70%)] max-md:bg-[linear-gradient(180deg,transparent_25%,rgb(7_8_13/0.75)_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-void" />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-28 md:pb-14">
        <div className="flex flex-wrap items-center gap-3 opacity-0 animate-[hero-fade_1s_0.2s_var(--ease-out-expo)_forwards]">
          <span className="chip">
            <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {profile.location}
          </span>
          <span className="chip">{profile.experienceLabel} in production</span>
        </div>

        <h1 id="hero-title" className="mt-8">
          <span className="block overflow-hidden font-mono text-sm tracking-[0.3em] text-mist md:text-base">
            <span className={rise} style={{ animationDelay: "0.25s" }}>HELLO, I&apos;M</span>
          </span>
          <span className="mt-3 block overflow-hidden pb-[0.06em] text-[clamp(3.6rem,13.5vw,13.5rem)] display">
            <span className={rise} style={{ animationDelay: "0.35s" }}>G DINESH</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em] text-[clamp(3.6rem,13.5vw,13.5rem)] display">
            <span className={rise} style={{ animationDelay: "0.45s" }}>
              BABU<span className="text-cyan">.</span>
            </span>
          </span>
          <span className="mt-4 block overflow-hidden">
            <span className={`${rise} text-[clamp(1.1rem,2.6vw,2rem)] font-medium tracking-[-0.02em]`} style={{ animationDelay: "0.6s" }}>
              <span className="text-gradient">FULL STACK AI ENGINEER</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 opacity-0 animate-[hero-fade_1.2s_0.9s_var(--ease-out-expo)_forwards] md:grid-cols-12 md:items-end">
          <p className="max-w-md font-serif text-xl italic leading-snug text-snow/85 md:col-span-5 md:text-2xl">
            &ldquo;{profile.tagline}&rdquo;
          </p>
          <div className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
            <ButtonLink section="projects" icon={<ArrowRight className="size-4" />}>
              Explore My Work
            </ButtonLink>
            <ButtonLink section="contact" variant="ghost" icon={<ArrowDownRight className="size-4" />}>
              Let&apos;s Connect
            </ButtonLink>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="container-x flex items-center justify-between border-t border-line py-5 font-mono text-[0.68rem] tracking-[0.2em] text-dim opacity-0 animate-[hero-fade_1s_1.3s_ease-out_forwards]">
        <span>SCROLL TO EXPLORE</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-cyan animate-scroll-cue" />
        </span>
        <span className="hidden sm:inline">BENGALURU · IST (UTC+5:30)</span>
      </div>
    </section>
  );
}
