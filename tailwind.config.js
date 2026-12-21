// Colours and fonts are CSS variables (see globals.css) so the admin Design tab can change them live.
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        pine: "rgb(var(--c-pine) / <alpha-value>)",
        moss: "rgb(var(--c-moss) / <alpha-value>)",
        mist: "rgb(var(--c-mist) / <alpha-value>)",
        bone: "rgb(var(--c-bone) / <alpha-value>)",
        sand: "rgb(var(--c-sand) / <alpha-value>)",
        marigold: "rgb(var(--c-marigold) / <alpha-value>)",
        clay: "rgb(var(--c-clay) / <alpha-value>)",
        dawn: "rgb(var(--c-dawn) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        rise: {
          from: { opacity: 0, transform: "translateY(40px)" },
          to: { opacity: 1, transform: "none" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        breathe: { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.05)" } },
        scan: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        rise: "rise 1.1s cubic-bezier(.16,.8,.2,1) both",
        "spin-slow": "spin-slow 24s linear infinite",
        breathe: "breathe 12s ease-in-out infinite",
        scan: "scan 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
