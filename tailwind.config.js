/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F2E9",
        ink: "#16281F",
        forest: "#1F3D2E",
        forestDark: "#122019",
        gold: "#C79A3E",
        goldDark: "#A87F2E",
        clay: "#8C5A3C",
        line: "#DCD5C2",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22,40,31,0.06), 0 8px 24px rgba(22,40,31,0.06)",
      },
    },
  },
  plugins: [],
};
