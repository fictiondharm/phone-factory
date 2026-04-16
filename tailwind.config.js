export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["Outfit", "sans-serif"],
        display: ["Cabinet Grotesk", "sans-serif"],
      },
      colors: {
        brand:  { DEFAULT: "#EA580C", hover: "#C2410C", light: "#FFF7ED" },
        cream:  { DEFAULT: "#F9F7F4", muted: "#F2F0ED" },
        card:   "#FFFFFF",
      },
    },
  },
  plugins: [],
}
