"use client";
import { motion } from "framer-motion";

/** Tiny re-implementation of the CFS idea from the C++ project: always run the task with the smallest vruntime. */
const TASKS = [
  { pid: 1, prio: 0, color: "bg-accent" },
  { pid: 2, prio: 1, color: "bg-fg/70" },
  { pid: 3, prio: 3, color: "bg-fg/45" },
  { pid: 4, prio: 6, color: "bg-fg/25" },
];
function schedule(slots = 28) {
  const vr = TASKS.map(() => 0);
  const out: number[] = [];
  for (let s = 0; s < slots; s++) {
    let k = 0;
    vr.forEach((v, i) => { if (v < vr[k]) k = i; });
    out.push(k);
    const weight = 1024 / (TASKS[k].prio + 1);
    vr[k] += 1024 / weight;
  }
  return out;
}
const SLOTS = schedule();

export function CfsGantt() {
  return (
    <div className="space-y-1.5">
      {TASKS.map((t, row) => (
        <div key={t.pid} className="flex items-center gap-2">
          <span className="w-9 font-mono text-[10px] text-muted">P{t.pid}</span>
          <div className="relative flex h-3 flex-1 gap-[2px]">
            {SLOTS.map((k, s) => (
              <motion.span
                key={s}
                className={`h-full flex-1 rounded-[2px] ${k === row ? t.color : "bg-fg/[0.04]"}`}
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: s * 0.05, duration: 0.25 }}
              />
            ))}
          </div>
        </div>
      ))}
      <p className="pt-1 font-mono text-[10px] text-muted">higher priority → slower vruntime growth → more turns</p>
    </div>
  );
}
