import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens -> primitive CSS vars (see globals.css)
        primary: "var(--color-primary)",
        accent: "var(--color-accent)",
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        "on-primary": "var(--color-on-primary)",
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "serif"],
      },
      spacing: {
        section: "6rem",
        "section-sm": "3.5rem",
        gutter: "1.5rem",
      },
      borderRadius: {
        card: "1rem",
        button: "9999px",
      },
      boxShadow: {
        card: "0 2px 10px -2px rgba(15, 76, 76, 0.10)",
        "card-hover": "0 8px 24px -4px rgba(15, 76, 76, 0.16)",
        nav: "0 1px 0 0 rgba(43, 58, 58, 0.06)",
      },
      maxWidth: {
        container: "80rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.3s ease-out",
        "accordion-up": "accordion-up 0.3s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
