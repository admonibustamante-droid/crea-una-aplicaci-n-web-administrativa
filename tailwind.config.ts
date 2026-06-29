import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#000000",
          mustard: "#D99A1C",
          cream: "#F2E7D1",
          red: "#C1121F"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(217,154,28,.28), 0 24px 60px rgba(0,0,0,.45)"
      }
    }
  },
  plugins: []
};

export default config;
