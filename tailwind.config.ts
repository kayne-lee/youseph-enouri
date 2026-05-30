import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        panel: "hsl(var(--panel))",
        panelStrong: "hsl(var(--panel-strong))",
        muted: "hsl(var(--muted))",
        line: "hsl(var(--line))",
        accent: {
          cyan: "#48d6d2",
          amber: "#f7b84b",
          red: "#f15b4c",
          green: "#65d889"
        }
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.28)",
        glass: "0 20px 70px rgba(0, 0, 0, 0.18)"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, hsl(var(--line) / 0.35) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--line) / 0.35) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
