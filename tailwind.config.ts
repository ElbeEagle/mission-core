import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
    "./src/store/**/*.{ts,tsx}",
    "./src/types/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hud: {
          bg: "#0f172a",
          panel: "#111d35",
          text: "#e2e8f0",
          muted: "#94a3b8",
          primary: "#38bdf8",
          accent: "#f97316",
        },
      },
      boxShadow: {
        "hud-blue": "0 0 0 1px rgba(56,189,248,.25), 0 0 24px rgba(56,189,248,.15)",
        "hud-orange":
          "0 0 0 1px rgba(249,115,22,.25), 0 0 24px rgba(249,115,22,.12)",
      },
      backgroundImage: {
        "hud-grid":
          "linear-gradient(to right, rgba(56,189,248,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        "hud-grid": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
