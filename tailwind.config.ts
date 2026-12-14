import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0A111F",
          navyLight: "#162238",
          navyBorder: "#1E2E4A",
          red: "#D90429",
          redHover: "#B50320",
          amber: "#D97706",
          amberLight: "#F59E0B",
          slateBg: "#F8FAFC",
          slateCard: "#FFFFFF",
          slateBorder: "#E2E8F0",
          textDark: "#0F172A",
          textMuted: "#475569",
          silver: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-oswald)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
