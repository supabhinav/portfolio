import { profile } from "@/data/content";
import { Reveal } from "../motion/Reveal";
import { CountUp } from "../motion/CountUp";
import { ArrowUpRight, GitHubIcon } from "../Icons";

type Repo = { name: string; language: string | null; fork: boolean; pushed_at: string; html_url: string; description: string | null };

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5", "C++": "#f34b7d", JavaScript: "#f1e05a", Java: "#b07219", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", TypeScript: "#3178c6",
};

async function getRepos(): Promise<Repo[]> {
  try {
    const r = await fetch("https://api.github.com/users/supabhinav/repos?per_page=100&sort=pushed", {
      next: { revalidate: 86400 },
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) return [];
    return (await r.json()) as Repo[];
  } catch {
    return [];
  }
}

export async function GitHub() {
  const repos = (await getRepos()).filter((r) => !r.fork);
  if (repos.length === 0) return null;
  const langs = Object.entries(
    repos.reduce<Record<string, number>>((a, r) => { if (r.language) a[r.language] = (a[r.language] ?? 0) + 1; return a; }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const total = langs.reduce((s, [, n]) => s + n, 0);
  const recent = repos.filter((r) => r.description).slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <Reveal className="glass overflow-hidden rounded-lg">
        <div className="grid md:grid-cols-[1fr_1.4fr]">
          <div className="border-b border-line p-8 md:border-b-0 md:border-r">
            <div className="flex items-center gap-3">
              <GitHubIcon className="h-6 w-6" />
              <p className="font-mono text-sm">github.com/supabhinav</p>
            </div>
            <div className="mt-8 text-5xl font-semibold"><CountUp value={repos.length} /></div>
            <p className="text-sm text-muted">public repositories</p>
            <div className="mt-8 flex h-2.5 overflow-hidden rounded-full">
              {langs.map(([l, n]) => (
                <span key={l} style={{ width: `${(n / total) * 100}%`, background: LANG_COLORS[l] ?? "#888" }} title={l} />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted">
              {langs.slice(0, 6).map(([l, n]) => (
                <li key={l} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[l] ?? "#888" }} />
                  {l} <span className="font-mono opacity-60">{Math.round((n / total) * 100)}%</span>
                </li>
              ))}
            </ul>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent">
              View profile <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Recently pushed</p>
            <ul className="mt-4 divide-y divide-line">
              {recent.map((r) => (
                <li key={r.name}>
                  <a href={r.html_url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="truncate font-medium transition group-hover:text-accent">{r.name}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{r.description}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-muted">
                      {new Date(r.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
