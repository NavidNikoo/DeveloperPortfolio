"use client";

import { useEffect, useRef } from "react";

/**
 * Architectural grid layer. The grid lines themselves are drawn with CSS
 * background-image (cheaper than canvas), and we apply two small effects:
 *
 *  - smooth mouse-parallax translate (low-pass filtered via lerp)
 *  - slow ambient drift so the grid feels alive even when idle
 *
 * Both updates write CSS custom properties on the wrapper, which a
 * `translate3d()` rule consumes — keeps work on the compositor, not paint.
 */
export function GridLayer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let start = performance.now();
    let running = true;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        start = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(raf);
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const elapsed = now - start;

      // Slow ambient drift superimposed on cursor parallax. Amplitudes are
      // single-digit pixels so the grid never visually "moves" — it breathes.
      const ambX = Math.sin(elapsed / 8000) * 4;
      const ambY = Math.cos(elapsed / 9500) * 4;

      const targetX = mx * 18 + ambX;
      const targetY = my * 18 + ambY;
      tx += (targetX - tx) * 0.04;
      ty += (targetY - ty) * 0.04;

      el.style.setProperty("--grid-tx", `${tx.toFixed(2)}px`);
      el.style.setProperty("--grid-ty", `${ty.toFixed(2)}px`);
      raf = requestAnimationFrame(tick);
    };

    if (!reduced) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="grid-layer pointer-events-none fixed inset-0 z-0"
    />
  );
}
