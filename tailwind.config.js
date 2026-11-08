/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mystix: {
          bg: "#06020E",
          bgSecondary: "#0F0722",
          panel: "#160B30",
          violet: "#B829FF",
          magenta: "#D946EF",
          cyan: "#00F0FF",
          gold: "#E5A95E",
          pink: "#FF36D9",
          green: "#42E8AB",
          text: "#F9F6FF",
          muted: "#B8A9D9",
          border: "rgba(184, 41, 255, 0.28)",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Uncut Sans Variable'", "'Uncut Sans'", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Fira Code'", "monospace"],
      },
      boxShadow: {
        "neon-violet": "0 0 32px -4px rgba(184, 41, 255, 0.65), 0 0 14px -2px rgba(217, 70, 239, 0.45), inset 0 1px 0 0 rgba(243, 193, 120, 0.3)",
        "neon-cyan": "0 0 30px -4px rgba(0, 240, 255, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)",
        "neon-gold": "0 0 28px -4px rgba(229, 169, 94, 0.55), inset 0 1px 0 0 rgba(255, 235, 190, 0.35)",
        "neon-pink": "0 0 28px -4px rgba(255, 54, 217, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.16)",
        "neon-green": "0 0 26px -4px rgba(66, 232, 171, 0.45)",
        "panel-luxury": "0 24px 60px -12px rgba(0, 0, 0, 0.85), 0 0 35px -10px rgba(184, 41, 255, 0.3), inset 0 1px 0 0 rgba(229, 169, 94, 0.28)",
      },
      backgroundImage: {
        "mystix-radial": "radial-gradient(circle at 50% 35%, rgba(184, 41, 255, 0.26) 0%, rgba(0, 240, 255, 0.10) 38%, rgba(6, 2, 14, 0) 72%)",
        "mystix-panel-grad": "linear-gradient(145deg, rgba(24, 11, 52, 0.92) 0%, rgba(12, 5, 28, 0.95) 100%)",
      },
    },
  },
  plugins: [],
};
