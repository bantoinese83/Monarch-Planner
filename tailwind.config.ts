import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        monarch: {
          50: "#f8fbff",
          100: "#edf6ff",
          200: "#d6ebff",
          300: "#b4d9ff",
          400: "#75b8ff",
          500: "#3d8cff",
          600: "#2564d4",
          700: "#1f4db0",
          800: "#1c3f8f",
          900: "#1a336f",
          accent: "#ffd166",
        },
        slate: {
          850: "#121826",
        },
      },
      boxShadow: {
        glow: "0 10px 40px rgba(37, 100, 212, 0.15)",
      },
      gridTemplateColumns: {
        planner: "280px 1fr",
      },
      keyframes: {
        pulseLine: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        "pulse-line": "pulseLine 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
