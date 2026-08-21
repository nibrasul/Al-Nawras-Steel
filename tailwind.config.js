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
        industrial: {
          black: "#07080A",
          dark: "#0E1017",
          surface: "#141722",
          card: "#191D2B",
          elevated: "#1F2436",
          border: "#252B3E",
          "border-light": "#2F364E",
          red: "#DC2626",
          "red-bright": "#EF4444",
          "red-hover": "#B91C1C",
          "red-dark": "#991B1B",
          text: "#FAFAFA",
          muted: "#9CA3AF",
          subtle: "#6B7280",
        },
        steel: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#07080A",
        },
        brand: {
          orange: "#DC2626",
          "orange-hover": "#B91C1C",
          red: "#DC2626",
          "red-hover": "#B91C1C",
          blue: "#0284C7",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Space Mono", "monospace"],
      },
      boxShadow: {
        'industrial': '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(220, 38, 38, 0.15)',
        'industrial-subtle': '0 4px 20px -5px rgba(0, 0, 0, 0.6)',
        'red-glow': '0 0 20px -3px rgba(220, 38, 38, 0.3)',
      },
    },
  },
  plugins: [],
};

