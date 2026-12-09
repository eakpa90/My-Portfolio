import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#061014",
        coal: "#0a1518",
        panel: "#0d1a1e",
        line: "rgba(45,212,191,0.16)",
        accent: "#2dd4bf",
        accent2: "#22d3ee",
        mist: "#94a3b8",
        fog: "#cbd5e1",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
