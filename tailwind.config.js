/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Core surfaces
        void: "#07040D",       // deepest background
        surface: "#0F0919",    // panel / section background
        "surface-light": "#170F27",
        // Purple family (primary luxury hue)
        amethyst: {
          DEFAULT: "#7C3AED",
          light: "#A855F7",
          bright: "#C084FC",
          dim: "#4C1D95",
        },
        // Muted gold — the "luxury" signature accent, used sparingly
        aurum: {
          DEFAULT: "#D4AF37",
          soft: "#E8CE7A",
        },
        // Text
        ink: {
          DEFAULT: "#F5F3FF",
          muted: "#A79BC7",
          faint: "#6E6284",
        },
        // Light mode surfaces
        pearl: {
          DEFAULT: "#FBF9FF",
          surface: "#F1ECFB",
          line: "#E1D6F5",
        },
      },
     fontFamily: {
          display: ["Clash Display", "sans-serif"],
         body: ["General Sans", "sans-serif"],
         mono: ["JetBrains Mono", "monospace"],
         serif: ["Cormorant Garamond", "serif"],
       },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(124,58,237,0.25), transparent 60%)",
        "aurum-line":
          "linear-gradient(180deg, transparent 0%, #D4AF37 50%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124,58,237,0.35)",
        "glow-lg": "0 0 80px rgba(124,58,237,0.45)",
        "glow-gold": "0 0 30px rgba(212,175,55,0.35)",
        card: "0 8px 40px rgba(0,0,0,0.45)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: 0.5, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.08)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};
