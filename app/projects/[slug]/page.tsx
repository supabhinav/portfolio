import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { CaseHeader, CaseSection, ResultsTable } from "@/components/case/CaseLayout";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/motion/Reveal";
import { Pipeline } from "@/components/case/Pipeline";
import { Gallery } from "@/components/case/Gallery";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <CaseHeader eyebrow="Case study" title={p.name} tagline={p.tagline} tech={p.tech} live={p.live} code={p.code} accent={p.accent} />

      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="grid grid-cols-3 gap-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="glass rounded-md p-5 text-center">
              <div className={`bg-gradient-to-r ${p.accent} bg-clip-text font-mono text-2xl font-semibold text-transparent md:text-3xl`}>{m.value}</div>
              <div className="mt-1 text-xs text-muted">{m.label}</div>
            </div>
          ))}
        </Reveal>
        {p.image && (
          <Reveal className="mt-10 overflow-hidden rounded-lg border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.name} screenshot`} className="w-full" />
          </Reveal>
        )}
        <div className="mt-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">Architecture</p>
          <Pipeline steps={p.architecture} />
        </div>
      </div>

      <CaseSection n="01" title="Overview"><p>{p.summary}</p></CaseSection>
      <CaseSection n="02" title="The problem"><p>{p.problem}</p></CaseSection>
      <CaseSection n="03" title="Approach">
        <ol className="space-y-4">
          {p.approach.map((a, i) => (
            <li key={i} className="flex gap-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line font-mono text-xs text-fg">{i + 1}</span>
              <span className="pt-0.5">{a}</span>
            </li>
          ))}
        </ol>
      </CaseSection>
      <CaseSection n="04" title="Results">
        <ResultsTable headers={p.results.headers} rows={p.results.rows} />
        <ul className="mt-6 space-y-2">
          {p.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{h}</li>)}
        </ul>
      </CaseSection>
      {p.gallery && p.gallery.length > 1 && (
        <CaseSection n="05" title="Screens">
          <Gallery shots={p.gallery} />
        </CaseSection>
      )}
      <CaseSection n={p.gallery && p.gallery.length > 1 ? "06" : "05"} title="What's next">
        <div className="flex flex-wrap gap-2">
          {p.next.map((n) => <span key={n} className="rounded-full border border-dashed border-line px-4 py-2 text-sm">{n}</span>)}
        </div>
      </CaseSection>

      <div className="mx-auto max-w-4xl px-6 py-24">
        <Link href={`/projects/${next.slug}`} className="glass group flex items-center justify-between rounded-lg p-8 transition hover:border-accent/50">
          <div>
            <p className="font-mono text-xs text-muted">Next project</p>
            <p className="mt-1 text-3xl font-semibold">{next.name}</p>
          </div>
          <ArrowRight className="h-8 w-8 text-accent transition group-hover:translate-x-2" />
        </Link>
      </div>
    </article>
  );
}
