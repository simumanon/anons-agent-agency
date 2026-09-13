import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-archivo)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-space)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        bg: "#fbfbfb",
        "bg-2": "#f4f4f4",
        ink: "#0a0a0a",
        muted: "#6b6b6b",
        line: "#e5e5e5",
        accent: "#34bb7b",
        "accent-ink": "#0f7a4d",
        "accent-soft": "rgba(52,187,123,.12)",
        white: "#ffffff",
      },
      maxWidth: { container: "76rem" },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,.05)",
        hover: "0 14px 34px rgba(0,0,0,.14)",
        lift: "0 26px 52px rgba(0,0,0,.18)",
        glow: "0 0 24px rgba(52,187,123,.25)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;