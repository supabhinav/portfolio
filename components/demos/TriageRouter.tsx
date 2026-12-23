"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Animated view of the TRIAGE idea: each incoming post hits a gate that looks at
 * label-free signals and routes it to pattern experts or knowledge experts.
 */
type Post = { id: number; route: "pattern" | "knowledge"; ood: number };

export function TriageRouter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const [posts, setPosts] = useState<Post[]>([]);
  const [counts, setCounts] = useState({ pattern: 0, knowledge: 0 });
  const id = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      const ood = Math.random();
      const route = ood > 0.5 ? "knowledge" : "pattern";
      const p = { id: id.current++, route, ood } as Post;
      setPosts((ps) => [...ps.slice(-10), p]);
      setTimeout(() => setCounts((c) => ({ ...c, [route]: c[route] + 1 })), 2200);
    }, 900);
    return () => clearInterval(t);
  }, [inView]);

  const W = 640, H = 300;
  const gate = { x: 300, y: 150 };
  const pattern = { x: 560, y: 70 };
  const knowledge = { x: 560, y: 230 };

  return (
    <div ref={ref} className="relative w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Diagram: posts flow into a trust gate and are routed to pattern experts or knowledge experts">
        <defs>
          <linearGradient id="tr-a" x1="0" x2="1"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent-2)" /></linearGradient>
          <filter id="tr-glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>

        <path d={`M40 150 L${gate.x - 40} 150`} stroke="var(--border)" strokeWidth="2" fill="none" />
        <path d={`M${gate.x + 40} 150 C 420 150, 440 ${pattern.y}, ${pattern.x - 60} ${pattern.y}`} stroke="var(--border)" strokeWidth="2" fill="none" />
        <path d={`M${gate.x + 40} 150 C 420 150, 440 ${knowledge.y}, ${knowledge.x - 60} ${knowledge.y}`} stroke="var(--border)" strokeWidth="2" fill="none" />

        <g>
          <rect x="4" y="122" width="64" height="56" rx="12" fill="var(--card)" stroke="var(--border)" />
          <text x="36" y="146" textAnchor="middle" className="fill-[var(--fg)] text-[11px] font-medium">Post</text>
          <text x="36" y="162" textAnchor="middle" className="fill-[var(--muted)] font-mono text-[9px]">img + text</text>
        </g>
        <rect x={gate.x - 36} y={gate.y - 36} width="72" height="72" rx="16" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={gate.x} y={gate.y - 4} textAnchor="middle" className="fill-[var(--fg)] text-[12px] font-semibold">Trust</text>
        <text x={gate.x} y={gate.y + 12} textAnchor="middle" className="fill-[var(--fg)] text-[12px] font-semibold">Gate</text>
        <text x={gate.x} y={gate.y + 58} textAnchor="middle" className="fill-[var(--muted)] font-mono text-[9px]">OOD · confidence · disagreement</text>

        {[{ p: pattern, t: "Pattern experts", s: "CLIP · SigLIP · DeBERTa", k: "pattern" as const },
          { p: knowledge, t: "Knowledge experts", s: "Qwen2.5 fact-checkers", k: "knowledge" as const }].map(({ p, t, s, k }) => (
          <g key={k}>
            <rect x={p.x - 70} y={p.y - 30} width="140" height="60" rx="14" fill="var(--card)" stroke={k === "pattern" ? "var(--muted)" : "var(--accent)"} strokeOpacity="0.6" />
            <text x={p.x} y={p.y - 6} textAnchor="middle" className="fill-[var(--fg)] text-[11px] font-semibold">{t}</text>
            <text x={p.x} y={p.y + 9} textAnchor="middle" className="fill-[var(--muted)] font-mono text-[8.5px]">{s}</text>
            <text x={p.x} y={p.y + 23} textAnchor="middle" className="fill-[var(--accent)] font-mono text-[9px]">routed: {counts[k]}</text>
          </g>
        ))}

        {posts.map((p) => {
          const end = p.route === "pattern" ? pattern : knowledge;
          const color = p.route === "pattern" ? "var(--muted)" : "var(--accent)";
          return (
            <motion.circle
              key={p.id} r="5" fill={color}
              initial={{ cx: 70, cy: 150, opacity: 0 }}
              animate={{
                cx: [70, gate.x - 36, gate.x, gate.x + 60, end.x - 70],
                cy: [150, 150, 150, 150 + (end.y - 150) * 0.35, end.y],
                opacity: [0, 1, 1, 1, 0],
                fill: ["var(--muted)", "var(--muted)", color, color, color],
              }}
              transition={{ duration: 2.2, ease: "easeInOut", times: [0, 0.35, 0.5, 0.7, 1] }}
            />
          );
        })}
      </svg>
    </div>
  );
}
