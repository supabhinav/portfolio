"use client";
import { motion, LayoutGroup } from "framer-motion";
import { useMemo, useState } from "react";

type Item = { id: number; title: string; topic: string; rel: number };
const POOL: Item[] = [
  { id: 1, title: "India beat Australia in Perth Test thriller", topic: "Cricket", rel: 0.97 },
  { id: 2, title: "Kohli's century: five key moments", topic: "Cricket", rel: 0.94 },
  { id: 3, title: "IPL auction: biggest buys of the night", topic: "Cricket", rel: 0.92 },
  { id: 4, title: "Bumrah ruled out of next ODI series", topic: "Cricket", rel: 0.9 },
  { id: 5, title: "ISRO schedules next Gaganyaan test flight", topic: "Science", rel: 0.78 },
  { id: 6, title: "RBI holds repo rate, signals easing", topic: "Economy", rel: 0.74 },
  { id: 7, title: "New open-source LLM tops Hindi benchmark", topic: "Tech", rel: 0.72 },
  { id: 8, title: "Monsoon forecast: above-normal rain expected", topic: "Weather", rel: 0.66 },
  { id: 9, title: "Assam tea exports hit five-year high", topic: "Economy", rel: 0.6 },
];
const COLORS: Record<string, string> = {
  Cricket: "bg-accent", Science: "bg-[#7d8a9c]", Economy: "bg-[#7f9471]", Tech: "bg-[#a08bb0]", Weather: "bg-[#c1a15a]",
};
const sim = (a: Item, b: Item) => (a.topic === b.topic ? 1 : 0.1);

/** Greedy Maximal Marginal Relevance: score = (1 − w)·relevance − w·max similarity to already chosen. */
function mmr(w: number, k = 5) {
  const chosen: Item[] = [];
  const rest = [...POOL];
  while (chosen.length < k) {
    let best = 0, bestS = -Infinity;
    rest.forEach((it, i) => {
      const red = chosen.length ? Math.max(...chosen.map((c) => sim(it, c))) : 0;
      const s = (1 - w) * it.rel - w * red;
      if (s > bestS) { bestS = s; best = i; }
    });
    chosen.push(rest.splice(best, 1)[0]);
  }
  return chosen;
}

export function MMRSlider() {
  const [w, setW] = useState(0);
  const feed = useMemo(() => mmr(w), [w]);
  const topics = new Set(feed.map((f) => f.topic)).size;
  const rel = feed.reduce((s, f) => s + f.rel, 0) / feed.length;

  return (
    <div className="glass rounded-lg p-6 md:p-8">
      <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Try it · MMR re-ranking</p>
          <h3 className="mt-3 text-2xl font-semibold">The diversity knob</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A reader who loves cricket gets a feed of only cricket. Turn up the diversity weight and NewsSphere&apos;s
            re-ranker trades a little relevance for range. The live app uses <span className="font-mono text-fg">w = 0.2</span>.
          </p>
          <label className="mt-8 block">
            <div className="mb-3 flex justify-between font-mono text-xs">
              <span className="text-muted">diversity weight</span>
              <span className="text-accent">w = {w.toFixed(2)}</span>
            </div>
            <input
              type="range" min={0} max={0.8} step={0.01} value={w}
              onChange={(e) => setW(parseFloat(e.target.value))}
              className="w-full accent-[var(--accent)]"
              aria-label="Diversity weight"
            />
            <div className="mt-1 flex justify-between text-[10px] text-muted"><span>Pure relevance</span><span>Max variety</span></div>
          </label>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line p-4">
              <div className="font-mono text-2xl font-semibold">{topics}<span className="text-sm text-muted">/5</span></div>
              <div className="text-xs text-muted">distinct topics</div>
            </div>
            <div className="rounded-xl border border-line p-4">
              <div className="font-mono text-2xl font-semibold">{rel.toFixed(2)}</div>
              <div className="text-xs text-muted">avg. relevance</div>
            </div>
          </div>
        </div>
        <LayoutGroup>
          <ol className="space-y-2.5">
            {feed.map((f, i) => (
              <motion.li
                layout key={f.id}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="flex items-center gap-4 rounded-md border border-line bg-bg-2/70 p-4"
              >
                <span className="font-mono text-xs text-muted">{i + 1}</span>
                <span className={`h-9 w-1 rounded-full ${COLORS[f.topic]}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{f.title}</p>
                  <p className="font-mono text-[11px] text-muted">{f.topic} · rel {f.rel.toFixed(2)}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </LayoutGroup>
      </div>
    </div>
  );
}
