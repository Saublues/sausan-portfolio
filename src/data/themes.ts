import type { ProjectTheme } from "@/types/theme";

export const NEUTRAL_THEME: ProjectTheme = {
  accent: "#141615",
  shadowTint: "rgba(20, 22, 21, 0.14)",
};

/* Refined studio-depth tinted elevation over a steady white canvas */
export const PROJECT_THEMES: Record<string, ProjectTheme> = {
  threatlens: {
    accent: "#B83B28",
    shadowTint: "rgba(184, 59, 40, 0.24)",
  },
  visensa: {
    accent: "#0E6B64",
    shadowTint: "rgba(14, 107, 100, 0.24)",
  },
  vora: {
    accent: "#7C6245",
    shadowTint: "rgba(124, 98, 69, 0.26)",
  },
  unslouch: {
    accent: "#245C46",
    shadowTint: "rgba(36, 92, 70, 0.24)",
  },
  "olist-bi": {
    accent: "#2557A7",
    shadowTint: "rgba(37, 87, 167, 0.25)",
  },
  recircle: {
    accent: "#9A4B2C",
    shadowTint: "rgba(154, 75, 44, 0.24)",
  },
};
