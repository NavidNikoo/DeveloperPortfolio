/**
 * Theme registry. Each theme is a quiet variation, not a different layout —
 * it adjusts accent color and the relative emphasis of each ambient layer
 * (grid, particles, neural connections, quant waveforms).
 *
 * All fields here are consumed by:
 *  - CSS via [data-theme="..."] selectors in app/globals.css
 *  - The ambient canvas via THEME_CONFIG (typed below)
 */

export const THEMES = ["system", "quant", "physics", "editorial"] as const;
export type Theme = (typeof THEMES)[number];
export const DEFAULT_THEME: Theme = "system";

export const isTheme = (v: unknown): v is Theme =>
  typeof v === "string" && (THEMES as readonly string[]).includes(v);

export interface ThemeConfig {
  label: string;
  description: string;
  /** Visible accent hex (mirrors --accent in globals.css). */
  accent: string;
  /** Same accent as "r, g, b" decimal triple for canvas rgba(). */
  accentRgb: string;
  /** Relative emphasis multipliers (0..1) for ambient layers. */
  layers: {
    grid: number;
    particles: number;
    connections: number;
    waves: number;
    pulses: number;
  };
}

export const THEME_CONFIG: Record<Theme, ThemeConfig> = {
  system: {
    label: "System",
    description: "Engineering grid · AI infrastructure",
    accent: "#7dd3c0",
    accentRgb: "125, 211, 192",
    layers: { grid: 1.0, particles: 0.65, connections: 0.55, waves: 0.25, pulses: 0.5 },
  },
  quant: {
    label: "Quant",
    description: "Data motion · trading systems",
    accent: "#9fd17a",
    accentRgb: "159, 209, 122",
    layers: { grid: 0.55, particles: 0.5, connections: 0.35, waves: 1.0, pulses: 0.3 },
  },
  physics: {
    label: "Physics",
    description: "Particle simulation · cinematic motion",
    accent: "#7da6f7",
    accentRgb: "125, 166, 247",
    layers: { grid: 0.35, particles: 1.0, connections: 0.95, waves: 0.1, pulses: 1.0 },
  },
  editorial: {
    label: "Editorial",
    description: "Typography first · minimal atmosphere",
    accent: "#c8c8cc",
    accentRgb: "200, 200, 204",
    layers: { grid: 0.25, particles: 0.18, connections: 0.12, waves: 0.0, pulses: 0.0 },
  },
};
