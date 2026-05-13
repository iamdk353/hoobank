/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        // Core surfaces
        primary: "#0F172A", // neutral-900 (tinted, not pure black)
        paper: "#F8FAFC", // neutral-100 (not pure white)

        // Brand — more committed, saturated
        secondary: "#0891B2", // bolder teal (increased saturation)
        accent: "#06E6F9", // brighter accent for highlights
        "accent-dark": "#0369A1", // darker teal for depth

        // Text helpers
        dimWhite: "rgba(248, 250, 252, 0.72)",
        dimBlue: "rgba(8, 145, 178, 0.12)", // updated to match new secondary
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      fontSize: {
        // Amplified scale for more drama
        "xs": "12px",
        "sm": "14px",
        "base": "16px",
        "lg": "18px",
        "xl": "20px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "40px",
        "5xl": "52px",
        "6xl": "68px",
        "7xl": "80px",
        "8xl": "96px",
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
};
