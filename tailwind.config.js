/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Redesigned Editorial Industrial Palette
        graphite: {
          950: "#0B0D11",
          900: "#0F1115",
          800: "#161920",
          700: "#1F242D",
          600: "#2C323E",
          500: "#4B5260",
          400: "#6F7685",
          300: "#9CA3AF",
          200: "#D1D5DB",
        },
        canvas: {
          white: "#FFFFFF",
          warm: "#F7F6F3",
          stone: "#EEEDE8",
          border: "#E2E0D8",
          "border-dark": "#252932",
        },
        accent: {
          red: "#C81E1E",
          "red-hover": "#A51616",
          "red-light": "#EF4444",
        },
        // Preserved semantic aliases for backward compatibility with admin/other modules
        industrial: {
          black: "#0F1115",
          dark: "#161920",
          surface: "#1B1F27",
          card: "#1F242D",
          elevated: "#262C37",
          border: "#252932",
          "border-light": "#343A47",
          red: "#C81E1E",
          "red-bright": "#EF4444",
          "red-hover": "#A51616",
          "red-dark": "#881313",
          text: "#FAFAFA",
          muted: "#9CA3AF",
          subtle: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(15, 17, 21, 0.04), 0 12px 32px -12px rgba(15, 17, 21, 0.08)",
        "editorial-lg": "0 20px 50px -15px rgba(15, 17, 21, 0.14)",
        industrial: "0 10px 30px -10px rgba(0, 0, 0, 0.45)",
        "industrial-subtle": "0 4px 20px -5px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};
