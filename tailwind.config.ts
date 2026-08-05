import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep indigo-violet — base of every gradient (from "Focus" glass button ref)
        ink: "#0A0B1E",
        surface: "#F6F7FC",
        "surface-soft": "#EFF1FB",
        primary: {
          DEFAULT: "#4B3FE4",
          light: "#7C6FFF",
          dark: "#241C7A",
        },
        // "Sexy Blue" accent range, from the color-study reference
        accent: {
          DEFAULT: "#007BFF",
          soft: "#5AA9FF",
          pale: "#B0E0E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-jakarta)", "monospace"],
      },
      backgroundImage: {
        "aurora-hero":
          "radial-gradient(60% 60% at 20% 15%, #7C6FFF 0%, transparent 60%), radial-gradient(50% 50% at 85% 20%, #007BFF 0%, transparent 55%), radial-gradient(70% 70% at 50% 100%, #241C7A 0%, transparent 60%), linear-gradient(180deg, #100B36 0%, #06071A 100%)",
        "glass-sheen":
          "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.05) 100%)",
      },
      boxShadow: {
        glow: "0 20px 60px -15px rgba(75, 63, 228, 0.45)",
        card: "0 10px 30px -10px rgba(10, 11, 30, 0.08)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(20px,-10px) scale(1.05)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        drift: "drift 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
