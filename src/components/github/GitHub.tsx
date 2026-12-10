import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";
import { getGitHubData, type GitHubData } from "@/lib/github";

const langColors: Record<string, string> = {
  TypeScript: "#4F8CFF",
  JavaScript: "#E8D44D",
  Python: "#38D9F9",
  Java: "#E76F51",
  HTML: "#F08A5D",
  CSS: "#925CFF",
  PHP: "#8892BF",
};

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function GitHubSection() {
  return (
    <section id="github" aria-labelledby="github-title" className="relative border-t border-line bg-navy/40 py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="github-title"
          index="08"
          label="Developer activity"
          title="In the open,"
          accent="on GitHub."
          intro="Live data from my public GitHub profile, refreshed hourly. Most of my professional work lives in private client repositories."
        />
        <Suspense fallback={<GitHubSkeleton />}>
          <GitHubContent />
        </Suspense>
      </div>
    </section>
  );
}

function GitHubSkeleton() {
  return <div className="panel mt-16 h-72 animate-pulse" aria-hidden="true" />;
}

async function GitHubContent() {
  const data = await getGitHubData(profile.githubUsername);
  if (!data) return <Unavailable />;
  return <GitHubView data={data} />;
}

function Unavailable() {
  return (
    <div className="panel mt-16 flex flex-col items-start gap-4 p-8 md:flex-row md:items-center md:justify-between">
      <p className="text-mist">GitHub&apos;s API couldn&apos;t be reached just now, so no statistics are shown.</p>
      <a href={profile.github} target="_blank" rel="noreferrer" className="chip text-snow hover:border-cyan">
        Visit github.com/{profile.githubUsername} <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

function GitHubView({ data }: { data: GitHubData }) {
  const totalLang = data.languages.reduce((s, l) => s + l.count, 0) || 1;
  return (
    <div className="mt-16 grid gap-6 lg:grid-cols-12">
      <Reveal className="panel flex flex-col p-6 md:p-8 lg:col-span-4">
        <div className="flex items-center gap-4">
          <Image src={data.avatarUrl} alt="" width={64} height={64} className="rounded-full border border-line" />
          <div>
            <p className="text-xl font-medium tracking-tight">@{profile.githubUsername}</p>
            <a href={data.profileUrl} target="_blank" rel="noreferrer" className="text-sm text-mist hover:text-cyan">
              github.com/{profile.githubUsername}
            </a>
          </div>
        </div>
        {data.bio ? <p className="mt-5 text-sm text-mist">{data.bio}</p> : null}
        <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line text-center">
          {[
            ["Public repos", data.publicRepos],
            ["Followers", data.followers],
            ["Following", data.following],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse bg-navy p-4">
              <dt className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-dim">{label}</dt>
              <dd className="text-2xl display">{value}</dd>
            </div>
          ))}
        </dl>

        {data.languages.length ? (
          <div className="mt-8">
            <p className="font-mono text-[0.62rem] tracking-[0.15em] text-dim">LANGUAGES · BY REPOSITORY COUNT</p>
            <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
              {data.languages.map((l) => (
                <span key={l.name} style={{ width: `${(l.count / totalLang) * 100}%`, background: langColors[l.name] ?? "#6B7385" }} />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-mist">
              {data.languages.map((l) => (
                <li key={l.name} className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: langColors[l.name] ?? "#6B7385" }} aria-hidden="true" />
                  {l.name} <span className="text-dim">{l.count}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium hover:text-cyan"
        >
          Open full profile <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </Reveal>

      <div className="lg:col-span-8">
        {data.contributions ? <Calendar contributions={data.contributions} /> : null}
        <p className="font-mono text-[0.62rem] tracking-[0.15em] text-dim">RECENTLY PUSHED</p>
        <Reveal stagger={0.06} className="mt-3 grid gap-3 sm:grid-cols-2">
          {data.repos.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group panel flex flex-col p-5 transition-colors hover:border-cyan/50"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-sm text-snow group-hover:text-cyan">{r.name}</p>
                <ArrowUpRight className="size-4 shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-mist">{r.description ?? "No description provided."}</p>
              <div className="mt-auto flex items-center gap-4 pt-4 font-mono text-[0.68rem] text-dim">
                {r.language ? (
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: langColors[r.language] ?? "#6B7385" }} aria-hidden="true" />
                    {r.language}
                  </span>
                ) : null}
                {r.stars > 0 ? (
                  <span className="flex items-center gap-1">
                    <Star className="size-3" aria-hidden="true" /> {r.stars}
                  </span>
                ) : null}
                <span>Updated {fmtDate(r.pushedAt)}</span>
              </div>
            </a>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

const levelBg = ["bg-line", "bg-electric/30", "bg-electric/55", "bg-cyan/70", "bg-cyan"];

function Calendar({ contributions }: { contributions: NonNullable<GitHubData["contributions"]> }) {
  return (
    <div className="panel mb-8 p-5">
      <p className="font-mono text-[0.62rem] tracking-[0.15em] text-dim">
        {contributions.total.toLocaleString("en-US")} CONTRIBUTIONS IN THE LAST YEAR
      </p>
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex w-max gap-[3px]" role="img" aria-label={`${contributions.total} contributions in the last year`}>
          {contributions.weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} on ${d.date}`} className={`size-[10px] rounded-[2px] ${levelBg[d.level]}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
