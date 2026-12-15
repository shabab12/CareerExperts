import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1360px" } },
    extend: {
      fontFamily: { sans: ['"IBM Plex Sans Arabic"', "system-ui", "sans-serif"] },
      colors: {
        ink: "#0B1F2A",
        "ink-soft": "#12303F",
        accent: { DEFAULT: "#00A38C", soft: "#E6F6F3" },
        paper: "#F6F4EF",
      },
      lineHeight: { arabic: "1.75" },
    },
  },
  plugins: [],
} satisfies Config;
