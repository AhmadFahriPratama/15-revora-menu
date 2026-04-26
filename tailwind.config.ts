import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#78350f",
        secondary: "#d97706",
        accent: "#fffbeb",
        background: "#fafaf9",
        foreground: "#451a03",
      },
    },
  },
  plugins: [],
};

export default config;
