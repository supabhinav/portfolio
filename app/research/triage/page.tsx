import type { Metadata } from "next";
import Link from "next/link";
import { research } from "@/data/content";
import { CaseHeader, CaseSection, ResultsTable } from "@/components/case/CaseLayout";
import { TriageRouter } from "@/components/demos/TriageRouter";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = { title: "TRIAGE · Research", description: research.summary };

export default function TriagePage() {
  return (
    <article>
      <CaseHeader eyebrow={`Research · ${research.status}`} title={research.title} tagline={research.full} tech={research.tech} code={research.code} accent="from-sky-500 to-pink-500" />
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="glass rounded-lg p-6"><TriageRouter /></Reveal>
        <p className="mt-3 text-center font-mono text-xs text-muted">{research.authors}</p>
      </div>

      <CaseSection n="01" title="Motivation"><p>{research.summary}</p></CaseSection>
      <CaseSection n="02" title="Method">
        <ul className="space-y-3">
          {research.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>)}
        </ul>
      </CaseSection>
      <CaseSection n="03" title="In-domain results">
        <p className="mb-4">On the base paper&apos;s fixed 4,210-post Fakeddit test set, means over seeds.</p>
        <ResultsTable headers={research.table.headers} rows={research.table.rows} />
      </CaseSection>
      <CaseSection n="04" title="Cross-domain">
        <p className="mb-4">Each of Fakeddit, Snopes and MediaEval 2016 held out in turn. The gate uses no labels from the target domain.</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {research.crossDomain.map((c) => (
            <div key={c.label} className="glass rounded-md p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest">{c.label}</p>
              <p className="mt-2 text-2xl font-semibold">
                {c.from !== c.to && <><span className="text-muted line-through decoration-1">{c.from}</span> <span className="text-accent">→</span> </>}
                <span className="text-gradient">{c.to}</span>
              </p>
            </div>
          ))}
        </div>
      </CaseSection>
      <CaseSection n="05" title="Findings">
        <ul className="space-y-3">
          {research.findings.map((f) => <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{f}</li>)}
        </ul>
      </CaseSection>

      <div className="mx-auto max-w-4xl px-6 py-24">
        <Link href="/projects/newssphere" className="glass group flex items-center justify-between rounded-lg p-8 transition hover:border-accent/50">
          <div><p className="font-mono text-xs text-muted">See the products</p><p className="mt-1 text-3xl font-semibold">NewsSphere</p></div>
          <ArrowRight className="h-8 w-8 text-accent transition group-hover:translate-x-2" />
        </Link>
      </div>
    </article>
  );
}
