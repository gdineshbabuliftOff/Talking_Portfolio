import { cacheLife } from "next/cache";

export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubData {
  avatarUrl: string;
  profileUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  repos: GitHubRepo[];
  languages: { name: string; count: number }[];
  /** Only available when GITHUB_TOKEN is configured (GraphQL requires auth). */
  contributions: { total: number; weeks: ContributionDay[][] } | null;
}

type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

const API = "https://api.github.com";

function headers(): HeadersInit {
  const h: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getContributions(username: string): Promise<GitHubData["contributions"]> {
  if (!process.env.GITHUB_TOKEN) return null;
  const query = `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
    totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`;
  const res = await fetch(`${API}/graphql`, {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;
  const levels: Record<string, ContributionDay["level"]> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: levels[d.contributionLevel] ?? 0 })),
    ),
  };
}

/** Public GitHub data, cached for an hour. Returns null when the API is unreachable — never made-up numbers. */
export async function getGitHubData(username: string): Promise<GitHubData | null> {
  "use cache";
  cacheLife("hours");

  try {
    const [userRes, repoRes] = await Promise.all([
      fetch(`${API}/users/${username}`, { headers: headers(), signal: AbortSignal.timeout(8000) }),
      fetch(`${API}/users/${username}/repos?per_page=100&sort=pushed`, { headers: headers(), signal: AbortSignal.timeout(8000) }),
    ]);
    if (!userRes.ok || !repoRes.ok) return null;
    const user = await userRes.json();
    const raw: RawRepo[] = await repoRes.json();
    const own = raw.filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== username.toLowerCase());

    const langCount = new Map<string, number>();
    own.forEach((r) => r.language && langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1));

    let contributions: GitHubData["contributions"] = null;
    try {
      contributions = await getContributions(username);
    } catch {
      contributions = null;
    }

    return {
      avatarUrl: user.avatar_url,
      profileUrl: user.html_url,
      bio: user.bio ?? null,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      repos: own.slice(0, 6).map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      })),
      languages: [...langCount.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
      contributions,
    };
  } catch {
    return null;
  }
}
