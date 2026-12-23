"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { nav, profile, projects } from "@/data/content";
import { scrollToId } from "../SmoothScroll";
import { toggleTheme } from "../ThemeToggle";
import { SearchIcon } from "../Icons";

type Cmd = { label: string; hint: string; run: () => void };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const cmds: Cmd[] = useMemo(() => [
    ...nav.map((n) => ({ label: `Go to ${n.label}`, hint: "Section", run: () => scrollToId(n.id) })),
    ...projects.map((p) => ({ label: `Case study: ${p.name}`, hint: "Page", run: () => router.push(`/projects/${p.slug}`) })),
    { label: "Research: TRIAGE", hint: "Page", run: () => router.push("/research/triage") },
    { label: "Copy email address", hint: "Action", run: () => { navigator.clipboard?.writeText(profile.email); setToast("Email copied"); } },
    { label: "Download resume", hint: "Action", run: () => window.open(profile.resume, "_blank") },
    { label: "Toggle light / dark theme", hint: "Action", run: toggleTheme },
    { label: "Open GitHub", hint: "Link", run: () => window.open(profile.links.github, "_blank") },
    { label: "Open LinkedIn", hint: "Link", run: () => window.open(profile.links.linkedin, "_blank") },
    { label: "Open LeetCode", hint: "Link", run: () => window.open(profile.links.leetcode, "_blank") },
  ], [router]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const ev = () => setOpen(true);
    window.addEventListener("keydown", key);
    window.addEventListener("open-palette", ev);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("open-palette", ev); };
  }, []);

  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(""), 1800); return () => clearTimeout(t); } }, [toast]);

  const run = (c?: Cmd) => { if (!c) return; setOpen(false); setTimeout(c.run, 60); };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              role="dialog" aria-label="Command menu"
              initial={{ y: 20, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 10, scale: 0.98, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-md border border-line bg-bg-2 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <SearchIcon className="h-4 w-4 text-muted" />
                <input
                  ref={input} value={q}
                  onChange={(e) => { setQ(e.target.value); setI(0); }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setI((v) => Math.min(v + 1, list.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setI((v) => Math.max(v - 1, 0)); }
                    if (e.key === "Enter") run(list[i]);
                  }}
                  placeholder="Type a command or search…"
                  className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
                />
                <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
              </div>
              <ul className="max-h-80 overflow-y-auto p-2" data-lenis-prevent>
                {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
                {list.map((c, idx) => (
                  <li key={c.label}>
                    <button
                      onMouseEnter={() => setI(idx)} onClick={() => run(c)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${idx === i ? "bg-accent/15 text-fg" : "text-muted"}`}
                    >
                      {c.label}
                      <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">{c.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-fg px-4 py-2 text-sm text-bg shadow-xl">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
