/** @type {import('tailwindcss').Config} */
module.exports = {
  // Hover styles only on devices that can hover (a tap on a phone doesn't leave a link lit).
  future: { hoverOnlyWhenSupported: true },
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Singularity Box v5 palette (same as the company site).
      colors: {
        sb: {
          black: "#05070b",
          navy: "#0a1622",
          cyan: "#8ef0f5",
          glow: "#c9fbfd",
          muted: "#8fa3ad",
          line: "#ffffff1a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["var(--font-display)", "var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
