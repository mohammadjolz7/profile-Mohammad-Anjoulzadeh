import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        panel: v("panel"),
        surface: v("surface"),
        line: v("line"),
        fg: v("fg"),
        soft: v("soft"),
        muted: v("muted"),
        brand: { DEFAULT: "#6d3df5", light: "#8b5cf6", violet: "#a78bfa", pink: "#c026d3" },
        cyan: { DEFAULT: v("cyan") },
        violet: v("violet"),
        mint: "#34d399",
      },
      fontFamily: {
        display: ["'Space Grotesk Variable'", "Vazirmatn Variable", "system-ui", "sans-serif"],
        sans: ["'Inter Variable'", "Vazirmatn Variable", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        fa: ["'Vazirmatn Variable'", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
};
export default config;
