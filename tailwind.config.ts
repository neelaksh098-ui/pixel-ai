import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#05060B",
          900: "#0A0E1A",
          850: "#0D1220",
          800: "#111830",
          700: "#1A2340",
        },
        aurora: {
          violet: "#7C6FFF",
          cyan: "#5EEAD4",
          magenta: "#F472B6",
          amber: "#FBBF24",
          blue: "#60A5FA",
        },
        glass: {
          border: "rgba(255,255,255,0.08)",
          surface: "rgba(255,255,255,0.04)",
          surfaceHover: "rgba(255,255,255,0.07)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "aurora-gradient":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,111,255,0.35), transparent), radial-gradient(ellipse 60% 50% at 80% 20%, rgba(94,234,212,0.15), transparent), radial-gradient(ellipse 60% 50% at 20% 60%, rgba(244,114,182,0.15), transparent)",
        "pixel-grad": "linear-gradient(135deg, #7C6FFF 0%, #5EEAD4 50%, #F472B6 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124,111,255,0.35)",
        "glow-cyan": "0 0 40px rgba(94,234,212,0.3)",
        glass: "0 8px 32px rgba(0,0,0,0.35)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-slow": "float 14s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        drift: "drift 20s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-20px) translateX(10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        drift: {
          "0%": { transform: "rotate(0deg) translateX(0)" },
          "100%": { transform: "rotate(360deg) translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
