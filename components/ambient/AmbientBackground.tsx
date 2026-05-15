"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { THEME_CONFIG, type Theme } from "../theme/themes";

/**
 * AmbientBackground — single full-viewport canvas that composes four
 * cohesive layers on top of the CSS systems grid:
 *
 *   1. Physics particles  · slow drift + cursor-proximity repulsion
 *   2. Neural connections · ultra-thin lines between close particles
 *   3. Pulses             · occasional bright dots traveling a connection
 *   4. Quant waveforms    · subliminal sine waves + streaming pixel rain
 *
 * Each layer's intensity is multiplied by the current theme's `layers`
 * config (see components/theme/themes.ts), so the same canvas reads as
 * "infrastructure", "data", "simulation", or "near-silent" depending on
 * the active theme. The whole canvas pauses on hidden tabs and respects
 * `prefers-reduced-motion`.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface Pulse {
  fromIdx: number;
  toIdx: number;
  /** 0..1 progress along the from→to segment. */
  t: number;
  /** Progress per millisecond. */
  speed: number;
}

const CONNECTION_DIST = 150;
const MOUSE_INFLUENCE = 130;
const MAX_PARTICLES = 70;
const PARTICLE_DENSITY_AREA = 26_000; // px² per particle

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  // Keep a live ref to the current theme so the rAF loop never closes over a
  // stale value. The effect itself only runs once on mount.
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let pulses: Pulse[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let lastT = performance.now();
    let lastPulseT = lastT;
    let raf = 0;
    let running = true;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      const count = Math.max(
        18,
        Math.min(MAX_PARTICLES, Math.floor((width * height) / PARTICLE_DENSITY_AREA)),
      );
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: 0.6 + Math.random() * 0.6,
      }));
      pulses = [];
    };

    const onResize = () => {
      setSize();
      initParticles();
    };
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reducedMotion) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(raf);
      }
    };

    function drawQuantWaves(t: number, accentRgb: string, intensity: number) {
      if (intensity < 0.02) return;

      // Soft sine waves at three vertical bands.
      ctx!.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const baseY = height * (0.28 + i * 0.22);
        const phase = (t / 4200 + i * 1.7) % (Math.PI * 2);
        const amp = 7 + i * 3.5;
        const freq = 0.0045 + i * 0.0012;
        ctx!.strokeStyle = `rgba(${accentRgb}, ${0.05 * intensity})`;
        ctx!.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const y = baseY + Math.sin(x * freq + phase) * amp;
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      // Streaming pixel rain — deterministic seeded positions, scrolling sideways.
      const dotsCount = 26;
      const time = t / 1000;
      for (let i = 0; i < dotsCount; i++) {
        const seed = (i * 9301 + 49297) % 233280;
        const seedF = seed / 233280;
        const speed = 18 + (i % 6) * 8;
        const x = ((time * speed + seedF * width * 2) % (width + 30)) - 15;
        const y = (seedF * 7919) % height;
        ctx!.fillStyle = `rgba(${accentRgb}, ${0.085 * intensity})`;
        ctx!.fillRect(x, y, 1, 1);
      }
    }

    function updateAndDrawParticles(dt: number, accentRgb: string, intensity: number) {
      const dtScale = dt / 16;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.vx += (Math.random() - 0.5) * 0.004;
        p.vy += (Math.random() - 0.5) * 0.004;

        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const d2 = dx * dx + dy * dy;
        if (d2 < MOUSE_INFLUENCE * MOUSE_INFLUENCE && d2 > 1) {
          const d = Math.sqrt(d2);
          const force = (1 - d / MOUSE_INFLUENCE) * 0.18;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }

        p.vx *= 0.985;
        p.vy *= 0.985;

        const vmax = 0.55;
        const v2 = p.vx * p.vx + p.vy * p.vy;
        if (v2 > vmax * vmax) {
          const v = Math.sqrt(v2);
          p.vx = (p.vx / v) * vmax;
          p.vy = (p.vy / v) * vmax;
        }

        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;

        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        else if (p.y > height + 12) p.y = -12;
      }

      if (intensity < 0.02) return;
      for (const p of particles) {
        ctx!.fillStyle = `rgba(${accentRgb}, ${0.55 * intensity})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function drawConnections(accentRgb: string, intensity: number) {
      if (intensity < 0.02) return;
      ctx!.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= CONNECTION_DIST * CONNECTION_DIST) continue;
          const d = Math.sqrt(d2);
          const a = (1 - d / CONNECTION_DIST) * 0.22 * intensity;
          ctx!.strokeStyle = `rgba(${accentRgb}, ${a})`;
          ctx!.beginPath();
          ctx!.moveTo(particles[i].x, particles[i].y);
          ctx!.lineTo(particles[j].x, particles[j].y);
          ctx!.stroke();
        }
      }
    }

    function spawnPulse(t: number, intensity: number) {
      // Spawn cadence inversely proportional to pulse intensity. Floor at
      // ~2.4s so the strongest theme still feels ambient, not busy.
      const minInterval = 4200 - 1600 * intensity;
      if (t - lastPulseT < minInterval) return;
      if (particles.length < 2) return;

      const startIdx = Math.floor(Math.random() * particles.length);
      const start = particles[startIdx];
      const candidates: number[] = [];
      for (let j = 0; j < particles.length; j++) {
        if (j === startIdx) continue;
        const dx = particles[j].x - start.x;
        const dy = particles[j].y - start.y;
        if (dx * dx + dy * dy < CONNECTION_DIST * CONNECTION_DIST) {
          candidates.push(j);
        }
      }
      if (candidates.length === 0) return;

      const toIdx = candidates[Math.floor(Math.random() * candidates.length)];
      pulses.push({
        fromIdx: startIdx,
        toIdx,
        t: 0,
        speed: 0.0009 + Math.random() * 0.0006,
      });
      lastPulseT = t;
    }

    function drawPulses(dt: number, accentRgb: string, intensity: number) {
      if (pulses.length === 0) return;
      const next: Pulse[] = [];
      for (const pulse of pulses) {
        pulse.t += pulse.speed * dt;
        if (pulse.t >= 1) continue;
        const from = particles[pulse.fromIdx];
        const to = particles[pulse.toIdx];
        if (!from || !to) continue;
        const x = from.x + (to.x - from.x) * pulse.t;
        const y = from.y + (to.y - from.y) * pulse.t;
        // Soft fade in/out along the segment.
        const fade = Math.sin(pulse.t * Math.PI);
        ctx!.fillStyle = `rgba(${accentRgb}, ${0.85 * intensity * fade})`;
        ctx!.beginPath();
        ctx!.arc(x, y, 1.7, 0, Math.PI * 2);
        ctx!.fill();
        next.push(pulse);
      }
      pulses = next;
    }

    function tick(now: number) {
      if (!running) return;
      const dt = Math.min(now - lastT, 48);
      lastT = now;

      const cfg = THEME_CONFIG[themeRef.current];
      const { accentRgb, layers } = cfg;

      ctx!.clearRect(0, 0, width, height);

      drawQuantWaves(now, accentRgb, layers.waves);
      updateAndDrawParticles(dt, accentRgb, layers.particles);
      drawConnections(accentRgb, layers.connections);

      if (layers.pulses > 0.05) {
        spawnPulse(now, layers.pulses);
      }
      drawPulses(dt, accentRgb, layers.pulses);

      raf = requestAnimationFrame(tick);
    }

    setSize();
    initParticles();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      // Render one static frame so the canvas isn't empty.
      tick(performance.now());
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="ambient-canvas pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ opacity: "var(--ambient-canvas-opacity, 1)" }}
    />
  );
}
