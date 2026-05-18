/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sora: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        inter: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0A0A0A",
        muted: "#6B7280",
        sand: {
          50: "#FAF8F6",
          100: "#F7F4F1",
          200: "#F4F1EE",
          300: "#ECE7E2",
        },
      },
      boxShadow: {
        card: "0 20px 40px -20px rgba(20, 18, 16, 0.18), 0 6px 14px -8px rgba(20, 18, 16, 0.08)",
        pill: "0 10px 24px -10px rgba(20, 18, 16, 0.18), 0 4px 10px -4px rgba(20, 18, 16, 0.08)",
        cta: "0 18px 40px -14px rgba(0, 0, 0, 0.55), 0 8px 18px -10px rgba(0, 0, 0, 0.35)",
        subtle: "0 1px 2px rgba(20, 18, 16, 0.06), 0 2px 8px rgba(20, 18, 16, 0.04)",
      },
      backgroundImage: {
        sand: "linear-gradient(180deg, #F7F4F1 0%, #F4F1EE 100%)",
        cta: "linear-gradient(180deg, #1A1A1A 0%, #050505 100%)",
      },
      letterSpacing: {
        tightest2: "-0.035em",
      },
    },
  },
  plugins: [],
};
