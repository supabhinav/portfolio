"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { certifications, timeline } from "@/data/content";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "../motion/Reveal";
import { ArrowUpRight } from "../Icons";

const badge: Record<string, string> = { work: "Experience", edu: "Education", award: "Achievement" };

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-32">
      <SectionHeading eyebrow="07 · Experience" title={<>Experience <span className="text-gradient">and education.</span></>} />
      <div ref={ref} className="relative ml-3 md:ml-0">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-1/2" />
        <motion.div style={{ scaleY }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent md:left-1/2" />
        <div className="space-y-12">
          {timeline.map((t, i) => (
            <div key={t.title} className={`relative grid md:grid-cols-2 ${i % 2 ? "" : "md:[&>div]:col-start-2"}`}>
              <span className="absolute left-0 top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg md:left-1/2" />
              <Reveal className={`pl-8 ${i % 2 ? "md:pl-0 md:pr-12 md:text-right" : "md:pl-12"}`}>
                <div className="glass rounded-md p-6">
                  <div className={`flex flex-wrap items-center gap-2 ${i % 2 ? "md:justify-end" : ""}`}>
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">{badge[t.type]}</span>
                    <span className="font-mono text-xs text-muted">{t.when}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{t.title}</h3>
                  <p className="text-sm text-fg/80">{t.org}</p>
                  <p className="mt-2 text-sm text-muted">{t.desc}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      <Reveal className="mb-8 mt-28">
        <h3 className="text-2xl font-semibold">Achievements & certifications</h3>
      </Reveal>
      <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
        {certifications.map((c) => (
          <StaggerItem key={c.name}>
            <a href={c.url} target="_blank" rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-md border border-line p-5 transition hover:border-accent/50 hover:bg-accent/[0.04]">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">{c.issuer}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent" />
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
