"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { workflow as process } from "@/data/content";

const icons = [
  // data
  <svg key="d" viewBox="0 0 120 120" className="h-full w-full"><g fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="60" cy="30" rx="36" ry="12" /><path d="M24 30v60c0 6.6 16 12 36 12s36-5.4 36-12V30" /><path d="M24 50c0 6.6 16 12 36 12s36-5.4 36-12M24 70c0 6.6 16 12 36 12s36-5.4 36-12" /></g></svg>,
  // model
  <svg key="m" viewBox="0 0 120 120" className="h-full w-full"><g fill="none" stroke="currentColor" strokeWidth="1.5">{[20, 50, 80].map((y) => <circle key={`a${y}`} cx="20" cy={y + 10} r="6" />)}{[15, 45, 75, 105].map((y) => <circle key={`b${y}`} cx="60" cy={y} r="6" />)}{[40, 80].map((y) => <circle key={`c${y}`} cx="100" cy={y} r="6" />)}{[30, 60, 90].flatMap((a) => [15, 45, 75, 105].map((b) => <path key={`${a}-${b}`} d={`M26 ${a}L54 ${b}`} opacity=".4" />))}{[15, 45, 75, 105].flatMap((a) => [40, 80].map((b) => <path key={`x${a}-${b}`} d={`M66 ${a}L94 ${b}`} opacity=".4" />))}</g></svg>,
  // evaluate
  <svg key="e" viewBox="0 0 120 120" className="h-full w-full"><g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 106h96M14 106V14" /><path d="M14 106 C 30 40, 60 26, 110 18" /><path d="M14 106 L110 14" strokeDasharray="4 4" opacity=".5" /><circle cx="40" cy="52" r="3" fill="currentColor" /></g></svg>,
  // ship
  <svg key="s" viewBox="0 0 120 120" className="h-full w-full"><g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M60 12c18 12 26 34 22 62H38c-4-28 4-50 22-62Z" /><circle cx="60" cy="44" r="8" /><path d="M38 74l-14 18h22M82 74l14 18H74M50 92l10 18 10-18" /></g></svg>,
];

/** Scroll-pinned story: the section sticks while four stages swap in. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(process.length - 1, Math.floor(v * process.length))));
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const p = process[active];

  return (
    <section id="process" ref={ref} className="relative" style={{ height: `${process.length * 85 + 40}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          <AnimatePresence mode="popLayout">
            <motion.span key={p.step}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="text-outline select-none font-display text-[40vw] font-bold leading-none md:text-[28vw]">
              {p.step}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">(03) How I work</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              From raw data <br />to a <span className="text-gradient">live URL.</span>
            </h2>
            <ol className="mt-10 space-y-1">
              {process.map((s, i) => (
                <li key={s.step} className="flex items-center gap-4">
                  <span className={`font-mono text-xs transition-colors ${i === active ? "text-accent" : "text-muted/50"}`}>{s.step}</span>
                  <span className={`font-display text-2xl font-semibold transition-all duration-500 md:text-3xl ${i === active ? "translate-x-2 text-fg" : "text-muted/40"}`}>{s.title}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-line">
              <motion.div style={{ width: bar }} className="h-full bg-accent" />
            </div>
          </div>

          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div key={p.step}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass border-glow rounded-lg p-8 md:p-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.kicker}</p>
                    <h3 className="mt-2 text-4xl font-semibold md:text-5xl">{p.title}</h3>
                  </div>
                  <div className="h-20 w-20 shrink-0 text-accent md:h-24 md:w-24">{icons[active]}</div>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-muted">{p.body}</p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p className="max-w-sm text-sm text-fg/80"><span className="text-accent">→ </span>{p.example}</p>
                  <span className="rounded-full bg-accent/15 px-4 py-1.5 font-mono text-sm font-semibold text-accent">{p.stat}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
