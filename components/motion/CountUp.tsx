"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CountUp({
  value, decimals = 0, prefix = "", suffix = "", duration = 1.8, from = 0,
}: { value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(from);
  useEffect(() => {
    if (!inView) return;
    const c = animate(from, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value, duration, from]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{n.toFixed(decimals)}{suffix}
    </span>
  );
}
