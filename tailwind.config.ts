import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Themeable via CSS variables (rgb channel format for opacity modifiers)
        bg:         "rgb(var(--color-bg) / <alpha-value>)",
        surface:    "rgb(var(--color-surface) / <alpha-value>)",
        "surface-2":"rgb(var(--color-surface-2) / <alpha-value>)",
        "surface-3":"rgb(var(--color-surface-3) / <alpha-value>)",
        primary:    "rgb(var(--color-primary) / <alpha-value>)",
        secondary:  "rgb(var(--color-secondary) / <alpha-value>)",
        // Fixed — do not change with theme
        accent:          "#C9A45C",
        "accent-muted":  "rgba(201,164,92,0.15)",
        success:         "#10B981",
        warning:         "#F59E0B",
        danger:          "#EF4444",
        "success-muted": "rgba(16,185,129,0.12)",
        "warning-muted": "rgba(245,158,11,0.12)",
        "danger-muted":  "rgba(239,68,68,0.12)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans:    ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono:    ["var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        xs:   ["13px", { lineHeight: "1.5" }],
        sm:   ["14px", { lineHeight: "1.5" }],
        base: ["16px", { lineHeight: "1.6" }],
        lg:   ["18px", { lineHeight: "1.5" }],
        xl:   ["20px", { lineHeight: "1.4" }],
        "2xl": ["24px", { lineHeight: "1.3" }],
        "3xl": ["30px", { lineHeight: "1.2" }],
        "4xl": ["36px", { lineHeight: "1.1" }],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg:  "12px",
        xl:  "16px",
        "2xl": "20px",
      },
      boxShadow: {
        // card uses CSS var so it auto-adapts to light/dark via globals.css overrides
        card:            "0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px var(--border-sm, rgba(255,255,255,0.06))",
        "card-hover":    "0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,164,92,0.2)",
        accent:          "0 0 20px rgba(201,164,92,0.15)",
        "card-light":      "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px #E2E8F0",
        "card-hover-light":"0 4px 12px rgba(0,0,0,0.12), 0 0 0 1px rgba(201,164,92,0.3)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        shimmer:   "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
