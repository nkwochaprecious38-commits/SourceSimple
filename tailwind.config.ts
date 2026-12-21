import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#13402b", dark: "#0c2b1d", deep: "#0a2217", mid: "#1d5a3e", tint: "#e4efe8" },
        accent: { DEFAULT: "#db7a13", dark: "#b8630c" },
        cream: "#f8f7f5", floral: "#fbf7f1", alice: "#f3f5f7", ghost: "#f1f6f4",
        ink: "#0e0e0e", noir: "#192127", gray: { 500: "#737373", 600: "#595957" },
      },
      fontFamily: {
        serif: ['"Libre Caslon Text"', "Georgia", "serif"],
        sans: ['"DM Sans Variable"', "DM Sans", "Arial", "sans-serif"],
      },
      maxWidth: { site: "1440px" },
    },
  },
  plugins: [],
} satisfies Config;
