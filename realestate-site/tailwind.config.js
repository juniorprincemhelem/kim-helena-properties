/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F1EDE3",
        parchment: "#E8E1D2",
        cream: "#FAF8F3",
        ink: "#1F2D3D",
        forest: {
          DEFAULT: "#2F4B3C",
          dark: "#213629",
          light: "#3F614E",
        },
        brass: {
          DEFAULT: "#B08D57",
          light: "#C9A876",
          dark: "#8C6F42",
        },
        brick: "#8C4A3C",
        line: "#D8CFBC",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(31,45,61,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,45,61,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "24px 24px",
      },
    },
  },
  plugins: [],
};