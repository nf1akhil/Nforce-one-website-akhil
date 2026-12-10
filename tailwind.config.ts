import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        graphite: "#333333",
        paper: "#F5F5F5",
        accent: {
          DEFAULT: "#D90000",
          600: "#C40000",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1680px",
      },
    },
  },
  plugins: [],
};

export default config;
