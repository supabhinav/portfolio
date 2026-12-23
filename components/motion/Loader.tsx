"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function markLoaded() {
  document.documentElement.dataset.loaded = "1";
  window.dispatchEvent(new Event("site-loaded"));
}

export function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.loaded === "1") { setLoaded(true); return; }
    const h = () => setLoaded(true);
    window.addEventListener("site-loaded", h);
    return () => window.removeEventListener("site-loaded", h);
  }, []);
  return loaded;
}

const NAME = "ABHINAV JHA";

/** Intro: a counter runs to 100 while the name assembles, then a curtain lifts. Shown once per visit. */
export function Loader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("intro-seen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { setShow(false); markLoaded(); return; }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const D = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / D, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("intro-seen", "1");
        document.documentElement.style.overflow = "";
        markLoaded();
      }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#05060a] p-8 text-[#eceef6] md:p-12"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex justify-between font-mono text-xs uppercase tracking-[0.3em] text-white/40">
            <span>Portfolio, 2026</span>
            <span>Silchar, India</span>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[13vw] font-semibold leading-none tracking-tighter md:text-[9vw]"
              initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.045 } } }}
            >
              {NAME.split("").map((c, i) => (
                <motion.span key={i} className="inline-block"
                  variants={{ h: { y: "110%", opacity: 0 }, s: { y: "0%", opacity: 1 } }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                  {c === " " ? "\u00a0" : c}
                </motion.span>
              ))}
            </motion.h1>
          </div>
          <div className="flex items-end justify-between gap-8">
            <div className="h-px flex-1 overflow-hidden bg-white/10">
              <div className="h-full bg-white" style={{ width: `${n}%` }} />
            </div>
            <span className="font-mono text-5xl tabular-nums md:text-7xl">{String(n).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
