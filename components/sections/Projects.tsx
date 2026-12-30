"use client";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/content";
import { SectionHeading } from "../motion/Reveal";
import { ArrowRight, ArrowUpRight, GitHubIcon } from "../Icons";

/** Browser-framed screenshot that cycles through the project's gallery. */
function Screens({ p }: { p: Project }) {
  const shots = p.gallery?.length ? p.gallery : p.image ? [{ src: p.image, caption: p.name }] : [];
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (shots.length < 2 || hover) return;
    const t = setInterval(() => setI((v) => (v + 1) % shots.length), 3200);
    return () => clearInterval(t);
  }, [shots.length, hover]);

  return (
    <Link href={`/projects/${p.slug}`} data-cursor="Open"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="group relative block overflow-hidden rounded-md border border-line bg-bg ">
      <div className="relative flex items-center gap-1.5 border-b border-line bg-bg-2/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-fg/[0.05] px-3 py-1 font-mono text-[10px] text-muted">
          {p.live?.replace("https://", "") ?? `github.com/supabhinav/${p.slug}`}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={shots[i]?.src}
            src={shots[i]?.src} alt={shots[i]?.caption}
            initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.04]"
          />
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="text-xs text-white/90">{shots[i]?.caption}</motion.p>
          </AnimatePresence>
          {shots.length > 1 && (
            <div className="mt-2 flex gap-1.5">
              {shots.map((_, k) => (
                <button key={k} onClick={(e) => { e.preventDefault(); setI(k); }} aria-label={`Screenshot ${k + 1}`}
                  className={`h-1 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/40"}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

function Card({ p, i, progress, total }: { p: Project; i: number; progress: MotionValue<number>; total: number }) {
  // As later cards slide over, earlier ones shrink and dim.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.05]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.5]);

  return (
    <div className="relative [@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:top-24" style={{ paddingTop: i * 18 }}>
      <motion.article style={{ scale }} className="relative origin-top overflow-hidden rounded-lg border border-line bg-bg-2 p-5 shadow-[0_-20px_80px_-30px_rgba(0,0,0,0.6)] md:p-8">
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <Screens p={p} />
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className={`rounded-full bg-gradient-to-r ${p.accent} px-2.5 py-0.5 font-semibold text-white`}>0{i + 1}</span>
              {p.live ? <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Live</span> : <span>Open source</span>}
            </div>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-[2.6rem]">{p.name}</h3>
            <p className="mt-2 text-lg text-muted">{p.tagline}</p>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {p.metrics.map((m) => (
                <div key={m.label} className="rounded-md border border-line bg-bg/50 p-3 text-center">
                  <div className={`bg-gradient-to-r ${p.accent} bg-clip-text font-mono text-lg font-semibold text-transparent md:text-xl`}>{m.value}</div>
                  <div className="mt-0.5 text-[11px] text-muted">{m.label}</div>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted">
              {p.highlights.slice(0, 2).map((h) => (
                <li key={h} className="flex gap-3"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${p.accent}`} />{h}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.tech.map((t) => <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>)}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/projects/${p.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg">
                Case study <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent/60">
                  Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`} className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent/60">
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-32 md:px-6">
      <SectionHeading
        eyebrow="04 · Selected work"
        title={<>Four projects I&apos;d happily <span className="text-gradient">walk you through.</span></>}
        sub="Each one is measured on data or prompts it never saw, and all four are live. Open any of them for the full write-up."
      />
      <div ref={ref} className="relative space-y-[12vh] pb-[6vh]">
        {projects.map((p, i) => <Card key={p.slug} p={p} i={i} total={projects.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
