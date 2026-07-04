import type { Config } from "tailwindcss";

/**
 * Design tokens live here + in globals.css (CSS variables).
 * Palette: near-black navy base, electric "volt" lime accent, cool ice teal
 * reserved for glow inside the 3D world. Two colors + neutrals, nothing more.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#050607", // page base
        panel: "#0a0c0d", // raised surfaces
        ink: "#e7eae4", // primary text
        dim: "#9aa39e", // secondary text
        faint: "#5c655e", // tertiary text
        volt: "#c8f169", // electric lime — the one accent
        ice: "#6fe0d8", // cool glow (3D + rare UI hints)
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        airy: "0.18em",
        vast: "0.32em",
      },
      transitionTimingFunction: {
        drift: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
