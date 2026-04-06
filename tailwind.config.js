/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#c44b08",
        "primary-container": "#e0621e",
        "on-primary": "#ffffff",
        "on-primary-container": "#ffdac4",
        secondary: "#7a4f35",
        "secondary-container": "#ffd9be",
        "on-secondary-container": "#5c3220",
        surface: "#fffaf7",
        "surface-bright": "#fffaf7",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fff4ec",
        "surface-container": "#ffeadb",
        "surface-container-high": "#ffe0cc",
        "surface-container-highest": "#ffd5bc",
        "on-surface": "#1e1007",
        "on-surface-variant": "#503928",
        "outline-variant": "#d9bfae",
        background: "#fffaf7",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        "2xl": "1rem",
        full: "9999px",
      },
      animation: {
        scroll: "scroll 30s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        scroll: {
          to: { transform: "translate(calc(-50% - 0.5rem))" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      boxShadow: {
        ambient: "0 16px 32px hsla(22,90%,12%,0.06)",
        "ambient-lg": "0 24px 48px hsla(22,90%,12%,0.12)",
      },
    },
  },
  plugins: [],
}
