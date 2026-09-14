import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-inter)", "Inter", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        bg: "#fafafa",
        "bg-2": "#f2f2f2",
        ink: "#0b0b0b",
        muted: "#6b6b6b",
        line: "#e6e6e6",
        accent: "#ffe61c",
        "accent-ink": "#b49600",
        dark: "#121212",
        white: "#ffffff",
      },
      maxWidth: { container: "76rem" },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,.05)",
        hover: "0 14px 34px rgba(0,0,0,.14)",
        lift: "0 26px 52px rgba(0,0,0,.18)",
        glow: "0 0 24px rgba(255,230,28,.4)",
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