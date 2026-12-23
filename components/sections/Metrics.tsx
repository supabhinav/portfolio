import { metrics } from "@/data/content";
import { CountUp } from "../motion/CountUp";
import { Stagger, StaggerItem } from "../motion/Reveal";

export function Metrics() {
  return (
    <section className="mx-auto max-w-7xl px-6">
      <Stagger className="grid grid-cols-2 border-y border-line md:grid-cols-5">
        {metrics.map((m, i) => (
          <StaggerItem key={m.label} className={`py-8 pr-4 ${i ? "md:border-l md:border-line md:pl-6" : ""}`}>
            <div className="text-4xl font-medium tracking-tight md:text-5xl">
              <CountUp value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
            </div>
            <div className="mt-2 text-sm">{m.label}</div>
            <div className="text-xs text-muted">{m.note}</div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
