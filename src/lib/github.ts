import "server-only";
import { cacheLife } from "next/cache";
import { allProjects } from "@/data/projects";
import { profile } from "@/data/profile";

export type RepoStats = {
  firstCommit: string;
  lastCommit: string;
  commits: number;
};

const REPO_NAME = /^[A-Za-z0-9._-]{1,100}$/;

async function gh(path: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-stats",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional: raises the rate limit from 60 to 5000 requests/hour. Read-only token, server side only.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(8000) });
}

type Commit = { commit: { author?: { date?: string }; committer?: { date?: string } } };
const dateOf = (c: Commit) => c.commit.author?.date ?? c.commit.committer?.date ?? "";

async function statsFor(repo: string): Promise<RepoStats | null> {
  if (!REPO_NAME.test(repo)) return null;
  const base = `/repos/${profile.githubUser}/${encodeURIComponent(repo)}/commits?per_page=1`;
  const latest = await gh(base);
  if (!latest.ok) return null;
  const latestJson = (await latest.json()) as Commit[];
  if (!latestJson.length) return null;
  const lastCommit = dateOf(latestJson[0]);

  // The "last" page of a per_page=1 listing is the very first commit; its page number is the commit count.
  const link = latest.headers.get("link") ?? "";
  const m = link.match(/[?&]page=(\d+)>;\s*rel="last"/);
  if (!m) return { firstCommit: lastCommit, lastCommit, commits: 1 };
  const commits = Number(m[1]);
  const first = await gh(`${base}&page=${commits}`);
  if (!first.ok) return null;
  const firstJson = (await first.json()) as Commit[];
  return { firstCommit: dateOf(firstJson[0]) || lastCommit, lastCommit, commits };
}

/** Build time of every project, from its first and last commit. Cached for a day. */
export async function getAllRepoStats(): Promise<Record<string, RepoStats>> {
  "use cache";
  cacheLife("days");
  const entries = await Promise.all(
    allProjects.map(async (p) => {
      try {
        return [p.id, await statsFor(p.repo)] as const;
      } catch {
        return [p.id, null] as const;
      }
    }),
  );
  const out: Record<string, RepoStats> = {};
  for (const [id, s] of entries) if (s) out[id] = s;
  return out;
}
