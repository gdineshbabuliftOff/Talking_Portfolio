import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Reveal, SplitReveal } from "@/components/animations/Reveal";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "LinkedIn", value: "in/dinesh-babu-g", href: profile.linkedin, icon: ArrowUpRight, external: true },
  { label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github, icon: ArrowUpRight, external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-void pb-28 pt-28 md:pb-40 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_0%,rgb(79_140_255/0.18),transparent_70%)]" />
      <div className="container-x relative">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-cyan">10</span>
          <span className="h-px w-10 bg-line" aria-hidden="true" />
          Contact
        </p>
        <h2 id="contact-title" aria-label="Have an idea? Let's build something extraordinary." className="mt-8">
          <SplitReveal as="span" text="HAVE AN IDEA?" className="block font-mono text-sm tracking-[0.3em] text-mist md:text-base" />
          <SplitReveal as="span" text="LET'S BUILD" className="mt-4 block text-[clamp(3rem,10vw,10rem)] display" />
          <SplitReveal as="span" text="SOMETHING" className="block text-[clamp(3rem,10vw,10rem)] display" />
          <SplitReveal
            as="span"
            text="extraordinary."
            className="block font-serif text-[clamp(3rem,10vw,10rem)] font-normal italic leading-[0.95] tracking-[-0.03em]"
            wordClassName="text-gradient pr-[0.08em]"
          />
        </h2>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-snow/85">
              Whether it&apos;s an interesting engineering challenge, an innovative product, or an opportunity to collaborate,
              I&apos;d love to hear from you.
            </p>
            <ul className="mt-10 border-t border-line">
              {links.map((l) => (
                <li key={l.label} className="border-b border-line">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex items-center justify-between py-5"
                  >
                    <span>
                      <span className="block font-mono text-[0.62rem] tracking-[0.18em] text-dim">{l.label.toUpperCase()}</span>
                      <span className="mt-1 block text-lg transition-colors group-hover:text-cyan">{l.value}</span>
                    </span>
                    <l.icon className="size-5 text-dim transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li className="border-b border-line">
                <a href={profile.resumeUrl} download className="group flex items-center justify-between py-5">
                  <span>
                    <span className="block font-mono text-[0.62rem] tracking-[0.18em] text-dim">RÉSUMÉ</span>
                    <span className="mt-1 block text-lg transition-colors group-hover:text-cyan">Download PDF</span>
                  </span>
                  <Download className="size-5 text-dim transition-all duration-500 group-hover:translate-y-0.5 group-hover:text-cyan" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
