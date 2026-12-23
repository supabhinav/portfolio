"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { otherWork } from "@/data/content";
import { CfsGantt } from "../demos/CfsGantt";
import { ArrowUpRight } from "../Icons";

const all = "All";
const categories = [all, ...Array.from(new Set(otherWork.map((w) => w.category)))];

export function OtherWorkGrid() {
  const [active, setActive] = useState(all);
  const items = otherWork.filter((w) => active === all || w.category === active);

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-line text-sm">
        {categories.map((c) => {
          const count = c === all ? otherWork.length : otherWork.filter((w) => w.category === c).length;
          const on = c === active;
          return (
            <button
              key={c} role="tab" aria-selected={on} onClick={() => setActive(c)}
              className={`relative -mb-px pb-3 transition-colors ${on ? "text-fg" : "text-muted hover:text-fg"}`}
            >
              {c} <span className="font-mono text-xs text-muted">{count}</span>
              {on && <motion.span layoutId="ow-filter" className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((w) => (
            <motion.div
              key={w.name} layout
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={w.kind === "cfs" && active === all ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
            >
              <a
                href={("live" in w && w.live) || w.code} target="_blank" rel="noreferrer"
                className="glass group flex h-full flex-col rounded-md p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold">{w.name}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{w.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{w.desc}</p>
                {w.kind === "cfs" && <div className="mt-6 flex-1"><CfsGantt /></div>}
                {"live" in w && w.live && <span className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[10px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Live demo</span>}
                <div className="mt-auto flex flex-wrap gap-x-2 gap-y-1 pt-5">
                  {w.tech.map((t) => <span key={t} className="font-mono text-[11px] text-muted">#{t.replace(/\s/g, "")}</span>)}
                </div>
              </a>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
