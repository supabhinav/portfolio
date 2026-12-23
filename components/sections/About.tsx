import { profile } from "@/data/content";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "../motion/Reveal";

const facts = [
  ["Now", "M.Tech, Computer Science & Engineering, NIT Silchar"],
  ["Before", "B.Tech CSE, Motihari College of Engineering · CGPA 8.38"],
  ["Research", "Multimodal fake-news detection (paper under review)"],
  ["Teaching", "TA for OS, DBMS and OOP labs, 200+ students"],
  ["Exams", "Qualified GATE 2025, CS & IT"],
  ["Interests", "Recommenders, retrieval, evaluation, backend systems"],
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-28">
      <SectionHeading eyebrow="01 · About" title={<>I&apos;m Abhinav, an ML engineer doing my M.Tech at <span className="text-gradient">NIT Silchar.</span></>} />
      <div className="grid gap-16 lg:grid-cols-[1fr_1.25fr]">
        <Reveal>
          <dl className="border-t border-line text-sm">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div>
          <div className="space-y-6 text-lg leading-relaxed text-fg/85">
            {profile.about.map((p, i) => <Reveal key={i} delay={i * 0.06}><p>{p}</p></Reveal>)}
          </div>
          <Stagger className="mt-14 grid gap-8 sm:grid-cols-3">
            {profile.principles.map((pr, i) => (
              <StaggerItem key={pr.t}>
                <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-lg font-medium">{pr.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{pr.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
