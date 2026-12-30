"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import { profile, projects, research } from "@/data/content";
import { useLoaded } from "../motion/Loader";
import { ArrowUpRight } from "../Icons";

const ease = [0.16, 1, 0.3, 1] as const;

const index = [
  { n: "01", name: projects[0].name, kind: "Recommender system", href: `/projects/${projects[0].slug}`, live: true },
  { n: "02", name: projects[1].name, kind: "RAG application", href: `/projects/${projects[1].slug}`, live: true },
  { n: "03", name: research.title, kind: "Research, under review", href: "/research/triage", live: false },
  { n: "04", name: projects[2].name, kind: "Predictive analytics", href: `/projects/${projects[2].slug}`, live: true },
  { n: "05", name: projects[3].name, kind: "AI agent + MCP", href: `/projects/${projects[3].slug}`, live: true },
];

function Line({ children, delay, show }: { children: React.ReactNode; delay: number; show: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" initial={{ y: "105%" }} animate={show ? { y: "0%" } : {}} transition={{ duration: 1.1, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const loaded = useLoaded();
  const ref = useRef<HTMLElement>(null);

  const meta = [
    profile.name,
    "M.Tech CSE, NIT Silchar",
    profile.location,
    "Open to SDE, ML and GenAI roles",
  ];

  return (
    <section ref={ref} className="relative mx-auto max-w-7xl px-6 pb-16 pt-28 md:pt-32">
      {/* Meta row */}
      <motion.div
        initial={{ opacity: 0 }} animate={loaded ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
        className="rule grid grid-cols-2 gap-y-2 pt-4 text-sm text-muted md:grid-cols-4"
      >
        {meta.map((m, i) => (
          <span key={m} className={i === 3 ? "flex items-center gap-2 md:justify-self-end" : ""}>
            {i === 3 && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
            {m}
          </span>
        ))}
      </motion.div>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_300px] lg:gap-16">
        <h1
          aria-label={profile.headline}
          className="text-[13vw] font-medium leading-[0.92] tracking-[-0.045em] sm:text-[10vw] lg:text-[7.2rem] xl:text-[8.4rem]"
        >
          <span aria-hidden>
            <Line delay={0.1} show={loaded}>I build ML</Line>
            <Line delay={0.18} show={loaded}>systems that <span className="text-gradient">ship,</span></Line>
            <Line delay={0.26} show={loaded}>and I <span className="text-gradient">measure</span></Line>
            <Line delay={0.34} show={loaded}><span className="text-gradient">them.</span></Line>
          </span>
        </h1>

        <motion.figure
          initial={{ opacity: 0, y: 30 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 0.4, ease }}
          className="w-56 self-end justify-self-end sm:w-64 lg:w-full"
        >
          <div className="aspect-square overflow-hidden rounded-full border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt={`Portrait of ${profile.name}`}
              className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 hover:scale-[1.03]" />
          </div>
          <figcaption className="mt-4 flex justify-center gap-3 text-xs text-muted">
            <span>{profile.name}</span>
          </figcaption>
        </motion.figure>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.5, ease }}
        className="mt-16 grid border-y border-line md:grid-cols-3 lg:mt-20"
      >
        {profile.focus.map((f, i) => (
          <div key={f.n} className={`py-6 md:px-6 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"}`}>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-medium tracking-tight">{f.short}</span>
              <span className="font-mono text-xs text-muted">{f.n}</span>
            </div>
            <p className="mt-1 text-sm text-fg">{f.title}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{f.desc}</p>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.6, ease }}
        className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_1.15fr]"
      >
        <div>
          <p className="max-w-md text-lg leading-relaxed text-fg/85">
            I&apos;m a software engineer who works on ML and GenAI: recommender systems, retrieval and multimodal models. I take them all the way to a live product and test each one on data it hasn&apos;t seen.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href={`mailto:${profile.email}`} className="underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent">Email me</a>
            <a href={profile.resume} target="_blank" className="underline decoration-line underline-offset-[6px] hover:decoration-fg">Résumé (PDF)</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-[6px] hover:decoration-fg">GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-[6px] hover:decoration-fg">LinkedIn</a>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm text-muted">Selected work</p>
          <ul className="border-t border-line">
            {index.map((w) => (
              <li key={w.n} className="border-b border-line">
                <Link href={w.href} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-4 transition-colors hover:text-accent">
                  <span className="font-mono text-xs text-muted">{w.n}</span>
                  <span className="text-xl font-medium tracking-tight md:text-2xl">
                    {w.name}
                    {w.live && <span className="ml-3 align-middle font-mono text-[10px] uppercase tracking-wider text-muted">live</span>}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-muted">
                    <span className="hidden sm:inline">{w.kind}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
