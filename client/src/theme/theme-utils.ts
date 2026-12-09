import { THEME_STORAGE_KEY, type ResolvedTheme, type Theme } from "./themes";

/**
 * Detect the operating system's color scheme preference.
 */
export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "dark";
  }
}

/**
 * Retrieve the saved theme preference from localStorage.
 */
export function getStoredTheme(storageKey = THEME_STORAGE_KEY): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const item = localStorage.getItem(storageKey);
    if (item === "light" || item === "dark" || item === "system") {
      return item;
    }
  } catch {
    // Storage access may be restricted
  }
  return null;
}

/**
 * Resolve a theme ("light" | "dark" | "system") into a concrete appearance ("light" | "dark").
 */
export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === "system") {
    return getSystemTheme();
  }
  return theme;
}

/**
 * Apply or remove the `.dark` class on the root <html> element.
 */
export function applyThemeClass(resolved: ResolvedTheme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (resolved === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

/**
 * Immediate initialization helper to prevent Flash of Unstyled Content (FOUC).
 */
export function initializeTheme(storageKey = THEME_STORAGE_KEY): ResolvedTheme {
  const stored = getStoredTheme(storageKey);
  const theme = stored ?? "system";
  const resolved = resolveTheme(theme);
  applyThemeClass(resolved);
  return resolved;
}
