import Link from "next/link";
import { Reveal } from "../motion/Reveal";
import { ArrowRight, ArrowUpRight, GitHubIcon } from "../Icons";

export function CaseHeader({
  eyebrow, title, tagline, tech, live, code, accent,
}: { eyebrow: string; title: string; tagline: string; tech: string[]; live?: string; code: string; accent: string }) {
  return (
    <header className="relative overflow-hidden pb-16 pt-40">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal>
          <Link href="/#projects" className="group mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <ArrowRight className="h-4 w-4 rotate-180 transition group-hover:-translate-x-1" /> Back to portfolio
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">{title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white">
                Live demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a href={code} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <GitHubIcon className="h-4 w-4" /> Source code
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-1.5">
            {tech.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</span>)}
          </div>
        </Reveal>
      </div>
    </header>
  );
}

export function CaseSection({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <div>
            <p className="font-mono text-xs text-accent">{n}</p>
            <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          </div>
          <div className="text-base leading-relaxed text-muted">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

export function ResultsTable({ headers, rows, highlightLast = true }: { headers: string[]; rows: string[][]; highlightLast?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-md border border-line">
      <table className="w-full text-left text-sm">
        <thead className="bg-fg/[0.03] font-mono text-xs uppercase tracking-wider text-muted">
          <tr>{headers.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => {
            const hl = highlightLast && i === rows.length - 1;
            return (
              <tr key={i} className={hl ? "bg-accent/[0.07] text-fg" : ""}>
                {r.map((c, j) => <td key={j} className={`px-4 py-3 ${j > 0 ? "font-mono" : ""} ${hl ? "font-semibold" : ""}`}>{c}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
