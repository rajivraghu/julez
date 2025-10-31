/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#137fec",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "danger": "#D0021B",
        "warning": "#F5A623",
        "success": "#7ED321",
        "surface-light": "#FFFFFF",
        "surface-dark": "#192734",
        "text-primary-light": "#101922",
        "text-primary-dark": "#f6f7f8",
        "text-secondary-light": "#5A6774",
        "text-secondary-dark": "#9dabb9",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
    },
  },
  plugins: [],
}