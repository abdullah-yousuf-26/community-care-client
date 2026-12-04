"use client";

import { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme =
      root.dataset.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME;

    root.dataset.theme = nextTheme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The theme still changes on this page if storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm"
      aria-label="Switch between light and dark mode"
      onClick={toggleTheme}
    >
      Theme
    </button>
  );
}
