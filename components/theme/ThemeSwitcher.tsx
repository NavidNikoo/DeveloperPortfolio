"use client";

import type { CSSProperties } from "react";
import { THEMES, THEME_CONFIG } from "./themes";
import { useTheme } from "./ThemeProvider";

/**
 * Tiny 4-dot theme selector. Each dot is colored with its theme's accent;
 * active dot scales up and gets a soft glow ring. Subtle by design — fits
 * into the sidebar footer without competing with the social icons.
 */
export function ThemeSwitcher() {
  const { theme, setTheme, mounted } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Visual theme"
      className="flex items-center gap-3"
    >
      {THEMES.map((id) => {
        const cfg = THEME_CONFIG[id];
        const active = mounted && theme === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${cfg.label} theme — ${cfg.description}`}
            title={cfg.label}
            onClick={() => setTheme(id)}
            className={[
              "group relative h-2.5 w-2.5 rounded-full transition-all duration-500 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-bg",
              active
                ? "scale-110"
                : "scale-90 opacity-50 hover:scale-100 hover:opacity-100",
            ].join(" ")}
            style={
              {
                backgroundColor: cfg.accent,
                boxShadow: active
                  ? `0 0 0 1px rgba(${cfg.accentRgb}, 0.35), 0 0 14px 2px rgba(${cfg.accentRgb}, 0.55)`
                  : "0 0 0 1px rgba(255,255,255,0.06)",
                ["--tw-ring-color" as string]: cfg.accent,
              } as CSSProperties
            }
          >
            <span className="sr-only">{cfg.label}</span>
          </button>
        );
      })}
    </div>
  );
}
