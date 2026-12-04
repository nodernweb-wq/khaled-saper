/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0b1f4f", orange: "#e8801b", "orange-d": "#d06f12", soft: "#fff1e2", tint: "#e8eefb",
        band: "#f6f8fc", line: "#e2e8f0", muted: "#5a6785", wa: "#12b981",
      },
      fontFamily: { sans: ["var(--f-ar)", "var(--f-lat)", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgb(11 31 79 / .04), 0 8px 24px -12px rgb(11 31 79 / .12)", btn: "0 10px 24px -10px rgb(232 128 27 / .7)" },
    },
  },
  plugins: [],
};
