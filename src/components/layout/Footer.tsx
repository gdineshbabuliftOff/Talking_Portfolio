import { navItems, profile } from "@/data/profile";
import { FooterMarquee } from "./FooterMarquee";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-void">
      <FooterMarquee text={`${profile.name} — ${profile.title} — `} />
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-2xl display tracking-tight">{profile.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">{profile.positioning}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow">Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-mist">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`/#${n.id}`} className="transition-colors hover:text-snow">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            <li><a className="hover:text-snow" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="hover:text-snow" href={profile.github} target="_blank" rel="noreferrer">github.com/{profile.githubUsername}</a></li>
            <li><a className="hover:text-snow" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-snow" href={profile.resumeUrl} download>Download résumé (PDF)</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 font-mono text-[0.7rem] text-dim sm:flex-row sm:justify-between">
        <p>© {profile.name}. Designed &amp; engineered by hand.</p>
        <p>{profile.location} · Next.js · React Three Fiber · GSAP</p>
      </div>
    </footer>
  );
}
