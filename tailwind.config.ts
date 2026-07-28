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
        "primary-dark": "var(--color-primary-dark)",
        "primary-light": "var(--color-primary-light)",
        accent: "var(--color-accent)",
        "accent-dark": "var(--color-accent-dark)",
        "accent-light": "var(--color-accent-light)",
        bg: "var(--color-bg)",
        "bg-alt": "var(--color-bg-alt)",
        surface: "var(--color-surface)",
        "surface-dark": "var(--color-surface-dark)",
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
        card: "1.25rem",
        button: "9999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 74, 73, 0.06), 0 10px 24px -8px rgba(15, 74, 73, 0.14)",
        "card-hover": "0 2px 4px rgba(15, 74, 73, 0.08), 0 24px 48px -12px rgba(15, 74, 73, 0.22)",
        nav: "0 1px 0 0 rgba(38, 51, 47, 0.06)",
        "glow-accent": "0 8px 24px -6px rgba(214, 122, 76, 0.45)",
        "glow-primary": "0 8px 24px -6px rgba(15, 74, 73, 0.35)",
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
        "ambient-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.3s ease-out",
        "accordion-up": "accordion-up 0.3s ease-out",
        "ambient-pulse": "ambient-pulse 14s ease-in-out infinite",
        "fade-in": "fade-in 0.2s ease-out",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
