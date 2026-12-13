/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nawras: {
          navy: "#001F5B",
          red: "#C8202F",
          mist: "#E4E6EA",
          "blue-grey": "#B9C2D3",
          charcoal: "#1D2330",
        },
        industrial: {
          black: "#07080A",
          dark: "#1D2330",
          surface: "#121824",
          border: "#252D3D",
          muted: "#94A3B8",
          red: "#C8202F",
          "red-hover": "#A61926",
          "red-bright": "#E03A49",
          navy: "#001F5B",
        },
        brand: {
          navy: "#001F5B",
          orange: "#C8202F",
          blue: "#001F5B",
        },
      },
      fontFamily: {
        display: ["Rubik", "system-ui", "sans-serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #001F5B 0%, #C8202F 100%)",
        "brand-gradient-subtle": "linear-gradient(135deg, #001F5B 0%, #B9C2D3 100%)",
      },
    },
  },
  plugins: [],
};
