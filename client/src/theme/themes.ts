/**
 * Theme System Types and Constants
 * Supporting light, dark, and system preference appearance modes,
 * as well as fixed, role-specific accent colors for Brand, Influencer, and Admin portals.
 */

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "influnite-theme";

/**
 * Approved Role-Based Design System Accent Colors (Fixed & Non-Negotiable)
 */
export const ROLE_ACCENTS = {
  brand: "#1B8565",
  influencer: "#6A0D7D",
  admin: "#076F92",
} as const;

export type RoleTheme = keyof typeof ROLE_ACCENTS;
