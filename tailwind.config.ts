import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        "surface-1": "var(--surface-1)",
        "surface-2": "var(--surface-2)",
        "surface-solid": "var(--surface-solid)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "border-subtle": "var(--border-subtle)",
        "border-strong": "var(--border-strong)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        button: "var(--button)",
        "button-hover": "var(--button-hover)",
        "accent-soft": "var(--accent-soft)",
        dawn: {
          top: "var(--dawn-top)",
          mid: "var(--dawn-mid)",
          bottom: "var(--dawn-bottom)",
        },
        lavender: "var(--lavender)",
        "soft-pink": "var(--soft-pink)",
        peach: "var(--peach)",
        "warm-white": "var(--warm-white)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        editorial: "1320px",
      },
      letterSpacing: {
        label: "0.3em",
      },
      borderRadius: {
        nav: "18px",
        ribbon: "28px",
      },
      keyframes: {
        "nebula-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -10px, 0) scale(1.02)" },
        },
      },
      animation: {
        "nebula-float": "nebula-float 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
