"use client";
import { motion, type Variants } from "framer-motion";

const variants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function Reveal({
  children, delay = 0, className, as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const C = motion[as];
  return (
    <C
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </C>
  );
}

export function Stagger({ children, className, gap = 0.08 }: { children: React.ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={variants} transition={{ duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-16">
      <div className="rule flex items-baseline justify-between pt-4 text-sm text-muted">
        <span>{eyebrow.includes("·") ? eyebrow.split("·")[1].trim() : eyebrow}</span>
        {eyebrow.includes("·") && <span className="font-mono text-xs">({eyebrow.split("·")[0].trim()})</span>}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
        {sub && <p className="max-w-md text-base leading-relaxed text-muted md:justify-self-end">{sub}</p>}
      </div>
    </Reveal>
  );
}
