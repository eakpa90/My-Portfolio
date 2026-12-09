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
        ink: "#0a0c10",
        coal: "#0e1116",
        panel: "#12161d",
        line: "rgba(148,163,184,0.14)",
        accent: "#5b8cff",
        accent2: "#7c6cff",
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
