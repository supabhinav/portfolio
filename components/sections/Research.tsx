import Link from "next/link";
import { research } from "@/data/content";
import { Reveal, SectionHeading } from "../motion/Reveal";
import { CountUp } from "../motion/CountUp";
import { TriageRouter } from "../demos/TriageRouter";
import { ArrowRight, GitHubIcon } from "../Icons";

export function Research() {
  return (
    <section id="research" className="relative scroll-mt-24 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="02 · Research"
          title={<>When should a fake-news detector <span className="text-gradient">trust itself?</span></>}
          sub={research.summary}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="glass rounded-lg p-4 md:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-accent px-3 py-1 font-mono text-[11px] text-accent">{research.status}</span>
              <span className="font-mono text-[11px] text-muted">{research.authors}</span>
            </div>
            <TriageRouter />
          </Reveal>

          <div>
            <Reveal>
              <h3 className="text-2xl font-semibold">{research.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{research.full}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 rounded-md border border-line p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{research.headline.label}</p>
              <div className="mt-3 flex items-baseline gap-3 text-4xl font-semibold">
                <span className="text-muted line-through decoration-1">{research.headline.from}</span>
                <ArrowRight className="h-6 w-6 self-center text-accent" />
                <span className="text-gradient"><CountUp value={research.headline.to} from={research.headline.from} decimals={3} duration={2.4} /></span>
              </div>
              <p className="mt-2 text-xs text-muted">Leave-one-domain-out across Fakeddit, Snopes and MediaEval 2016</p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                {research.points.slice(0, 3).map((p) => (
                  <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/research/triage" className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg">
                  Read the breakdown <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <a href={research.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm">
                  <GitHubIcon className="h-4 w-4" /> Code
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
