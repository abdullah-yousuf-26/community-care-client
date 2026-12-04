export const LIGHT_THEME = "forest-marigold-light";
export const DARK_THEME = "forest-marigold-dark";
export const THEME_STORAGE_KEY = "communitycare-theme";

export const restoreThemeScript = `
  try {
    const savedTheme = window.localStorage.getItem("${THEME_STORAGE_KEY}");

    if (savedTheme === "${LIGHT_THEME}" || savedTheme === "${DARK_THEME}") {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch {
    // Use the default light theme if browser storage is unavailable.
  }
`;
