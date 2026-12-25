/** @type {import('tailwindcss').Config} */
// Design tokens. The values are CSS variables, set in app/globals.css for paper,
// dark ("lab at night") and paper mode, so a colour is only ever defined in one place.
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        rule: "var(--rule)",
        red: "var(--red)",
        forecast: "var(--forecast)",
      },
      fontFamily: {
        display: "var(--display)",
        body: "var(--body)",
        mono: "var(--mono)",
      },
    },
  },
  plugins: [],
};
