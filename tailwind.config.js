/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        term: {
          bg: "#080b11",
          panel: "#0e131c",
          border: "#1a2534",
        },
        // Alienware "moonlight" — electric cyan-blue glow (token kept named
        // `green` so all existing accent classes recolor at once)
        green: {
          DEFAULT: "#2dd4ff",
          bright: "#8ae7ff",
          dim: "#38bdf8",
          deep: "#0e7490",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      container: {
        center: true,
        padding: "1.5rem",
        screens: { "2xl": "1080px" },
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
