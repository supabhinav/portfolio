import { SectionHeading } from "../motion/Reveal";
import { MMRSlider } from "../demos/MMRSlider";
import { OtherWorkGrid } from "./OtherWorkGrid";

export function OtherWork() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <MMRSlider />
      <div className="mt-32">
        <SectionHeading eyebrow="05 · Other projects" title={<>Smaller things <span className="text-gradient">I&apos;ve built.</span></>} />
        <OtherWorkGrid />
      </div>
    </section>
  );
}
