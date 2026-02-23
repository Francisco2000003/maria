/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        typing: {
          "0%": { width: "0ch" },
          "100%": { width: "13ch" }, // "María & Aurora" ~ 13 chars (incluye espacios)
        },
        blink: {
          "50%": { borderColor: "transparent" },
          "100%": { borderColor: "currentColor" },
        },
      },
      animation: {
        typing: "typing 1s steps(13) 1 forwards, blink .7s step-end infinite",
      },
    },
  },
  plugins: [],
};