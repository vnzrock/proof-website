import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#222222",
        "ink-soft": "#373737",
        bone: "#f6f6f6",
        line: "#ebebeb",
        accent: "#000060",
      },
      fontFamily: {
        sans: [
          "var(--font-base-latin)",
          "var(--font-tc)",
          "system-ui",
          "PingFang TC",
          "Microsoft JhengHei",
          "sans-serif",
        ],
        display: [
          "var(--font-display-latin)",
          "var(--font-tc)",
          "system-ui",
          "PingFang TC",
          "Microsoft JhengHei",
          "sans-serif",
        ],
        tc: ["var(--font-tc)", "PingFang TC", "Microsoft JhengHei", "sans-serif"],
      },
      maxWidth: {
        site: "1800px",
      },
      spacing: {
        "site-x": "min(5vw, calc(2.5vw + 24px))",
      },
      letterSpacing: {
        tightish: "-0.015em",
        tighter2: "-0.025em",
        widish: "0.06em",
      },
      transitionTimingFunction: {
        glide: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
