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
        ink: "#201C1A",
        crimson: {
          DEFAULT: "#A5222E",
          deep: "#211D1E",
          light: "#941F29",
        },
        ivory: "#FAF1E5",
        paper: "#F8F4ED",
        amber: {
          DEFAULT: "#E8B34E",
          soft: "#F6E6C7",
        },
        line: "#DED4C8",
      },
      fontFamily: {
        display: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(32,28,26,.04), 0 12px 32px -12px rgba(32,28,26,.14)",
        lift: "0 2px 4px rgba(32,28,26,.05), 0 24px 48px -14px rgba(32,28,26,.25)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 44s linear infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
