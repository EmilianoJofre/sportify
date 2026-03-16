import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY } from "@/utils/constants";

export type AppTheme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<AppTheme>(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as AppTheme | null;
    return stored ?? "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme((previous) => (previous === "light" ? "dark" : "light"))
  };
}
