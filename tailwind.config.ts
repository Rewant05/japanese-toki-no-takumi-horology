import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#08090d",
        gold: "#c8a95a",
        ivory: "#f5efe3",
        steel: "#8f969a",
        navy: "#101c2c",
        sakura: "#d8a8ad",
      },
      boxShadow: {
        "gold-soft": "0 24px 80px rgba(200, 169, 90, 0.16)",
      },
      letterSpacing: {
        refined: "0.08em",
      },
    },
  },
  plugins: [],
};

export default config;
