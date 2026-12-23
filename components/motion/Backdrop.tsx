"use client";
import { useEffect, useRef } from "react";

/**
 * Quiet animated background: fine contour lines that drift slowly,
 * like a topographic map. One line is drawn in the accent colour.
 * Bends gently towards the pointer. Static under prefers-reduced-motion.
 */
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, t = Math.random() * 100;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const colors = () => {
      const cs = getComputedStyle(document.documentElement);
      return { fg: cs.getPropertyValue("--fg").trim() || "#ecebe4", accent: cs.getPropertyValue("--accent").trim() || "#ff6a2b" };
    };
    let c = colors();
    const themeObs = new MutationObserver(() => { c = colors(); if (reduce) draw(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      const lines = Math.max(14, Math.round(h / 46));
      const gap = h / (lines - 1);
      const step = 14;
      for (let i = 0; i < lines; i++) {
        const baseY = i * gap;
        const accent = i === Math.floor(lines * 0.62);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const n =
            Math.sin(x * 0.0021 + t * 0.35 + i * 0.42) * 22 +
            Math.sin(x * 0.0047 - t * 0.22 + i * 0.9) * 11 +
            Math.sin(x * 0.0009 + t * 0.12 + i * 0.15) * 30;
          let y = baseY + n;
          const dx = x - mouse.x, dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          y += Math.exp(-d2 / 26000) * 26 * Math.sign(dy || 1);
          if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent ? c.accent : c.fg;
        ctx.globalAlpha = accent ? 0.35 : 0.055;
        ctx.lineWidth = accent ? 1.1 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    let visible = true;
    const loop = () => {
      if (visible) { t += 0.006; draw(); }
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX; mouse.ty = e.clientY; };
    const onLeave = () => { mouse.tx = -9999; mouse.ty = -9999; };
    const onVis = () => { visible = !document.hidden; };

    resize(); draw();
    window.addEventListener("resize", () => { resize(); draw(); });
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVis);
    }
    return () => {
      cancelAnimationFrame(raf); themeObs.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ maskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, #000 40%, transparent 100%)" }}
    />
  );
}
