// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Antonio"', "Impact", "Arial Narrow", "sans-serif"],
        script: ['"Allura"', "cursive"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        obsidian: "#080808",
        surface: "#0F0F0F",
        crimson: "#D61F26",
        "crimson-bright": "#E52B32",
        "crimson-deep": "#5B0B0E",
        bone: "#F4F2EE",
        muted: "#9E9B95",
      },
    },
  },
  plugins: [],
};
