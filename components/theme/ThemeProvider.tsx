"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_THEME, isTheme, type Theme } from "./themes";

const STORAGE_KEY = "portfolio-theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  /** True after first client mount — useful to gate UI that depends on stored theme. */
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  mounted: false,
});

/**
 * Inline script string that runs BEFORE React hydration and stamps the
 * user's stored theme onto <html data-theme>. Prevents a flash of the
 * default theme on first paint. Inject via `dangerouslySetInnerHTML`
 * inside <head>.
 */
export const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
    var valid = ["system","quant","physics","editorial"];
    if (!t || valid.indexOf(t) === -1) t = ${JSON.stringify(DEFAULT_THEME)};
    document.documentElement.dataset.theme = t;
  } catch (e) {
    document.documentElement.dataset.theme = ${JSON.stringify(DEFAULT_THEME)};
  }
})();
`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Initial render (SSR + hydration) uses the default. After mount we sync
  // from <html data-theme> which was set by THEME_INIT_SCRIPT, then keep
  // DOM + localStorage in sync on every subsequent change.
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const fromDom = document.documentElement.dataset.theme;
    if (isTheme(fromDom)) setThemeState(fromDom);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore quota / privacy errors */
    }
  }, [theme, mounted]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
