"use client";
import { motion } from "framer-motion";

/** Animated architecture pipeline: nodes light up in order while a pulse travels along the line. */
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="glass relative overflow-hidden rounded-lg p-6 md:p-8">
      <div className="relative grid gap-3 md:grid-cols-6 md:gap-0">
        <div className="absolute left-[8%] right-[8%] top-[22px] hidden h-px bg-line md:block" aria-hidden />
        <motion.div aria-hidden
          className="absolute top-[19px] hidden h-[7px] w-[7px] rounded-full bg-accent md:block"
          initial={{ left: "8%" }} animate={{ left: ["8%", "92%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }} />
        {steps.map((s, i) => (
          <motion.div key={s}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="relative flex items-center gap-4 md:flex-col md:gap-3 md:text-center">
            <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/50 bg-bg-2 font-mono text-xs text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium leading-snug md:px-2 md:text-[13px]">{s}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
