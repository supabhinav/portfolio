"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, profile } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";
import { MenuIcon, SearchIcon, XIcon } from "./Icons";
import { scrollToId } from "./SmoothScroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  const go = (id: string) => { setOpen(false); scrollToId(id); };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className={`transition-colors duration-300 ${scrolled ? "border-b border-line bg-bg/90 backdrop-blur-md" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-[15px] font-medium tracking-tight">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === n.id ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:text-fg lg:flex"
            aria-label="Open command menu"
          >
            <SearchIcon className="h-3.5 w-3.5" />
            <kbd className="font-mono">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="glass absolute top-16 mx-4 w-[calc(100%-2rem)] rounded-md p-3 md:hidden"
          >
            {nav.map((n, i) => (
              <motion.button
                key={n.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => go(n.id)}
                className="block w-full rounded-xl px-4 py-3 text-left text-base hover:bg-fg/5"
              >
                {n.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
