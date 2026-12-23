import { skills } from "@/data/content";
import { Reveal, SectionHeading } from "../motion/Reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-28">
      <SectionHeading eyebrow="06 · Skills" title={<>Tools I use <span className="text-gradient">most days.</span></>} />
      <div className="border-t border-line">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.04}>
            <div className="grid gap-3 border-b border-line py-5 md:grid-cols-[14rem_1fr]">
              <p className="text-sm text-muted">{s.group}</p>
              <p className="text-lg leading-relaxed">{s.items.join(", ")}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
