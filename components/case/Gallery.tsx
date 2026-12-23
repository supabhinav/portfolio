"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Screenshot grid with a keyboard-friendly lightbox. */
export function Gallery({ shots }: { shots: { src: string; caption: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => ((v ?? 0) + 1) % shots.length);
      if (e.key === "ArrowLeft") setOpen((v) => ((v ?? 0) - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, shots.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, i) => (
          <motion.button key={s.src} onClick={() => setOpen(i)} data-cursor="Zoom"
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.1, duration: 0.6 }}
            className={`group overflow-hidden rounded-md border border-line bg-bg-2 text-left ${i === 0 && shots.length % 2 === 1 ? "sm:col-span-2" : ""}`}>
            <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.caption} loading="lazy" className="w-full transition duration-700 group-hover:scale-[1.03]" />
            </div>
            <p className="px-4 py-3 text-sm text-muted">{s.caption}</p>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md md:p-12"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.figure key={open} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
              className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shots[open].src} alt={shots[open].caption} className="max-h-[80vh] w-auto rounded-xl" />
              <figcaption className="mt-3 flex justify-between text-sm text-white/80">
                <span>{shots[open].caption}</span>
                <span className="font-mono text-white/50">{open + 1} / {shots.length} · ← → · Esc</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
