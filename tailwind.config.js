import colors from "tailwindcss/colors";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/renderer/index.html",
    "./src/renderer/src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter Variable",
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        // Semantic Token Mapping
        app: "var(--color-bg-app)",
        surface: "var(--color-bg-surface)",
        "surface-glass": "var(--color-bg-surface-glass)",
        default: "var(--color-border-default)",

        // Scale Mappings
        primary: colors.blue,
        secondary: colors.purple,
        accent: colors.pink,
        success: colors.emerald,
        warning: colors.amber,
        danger: colors.red,
        info: colors.sky,
        neutral: colors.slate,
      },
      textColor: {
        primary: "var(--color-text-primary)",
        muted: "var(--color-text-muted)",
        inverse: "var(--color-text-inverse)",
      },
      fontSize: {
        "display-xl": [
          "60px",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "display-l": [
          "48px",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "display-m": [
          "36px",
          { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        h1: [
          "32px",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        h2: [
          "24px",
          { lineHeight: "1.3", letterSpacing: "0em", fontWeight: "600" },
        ],
        h3: [
          "20px",
          { lineHeight: "1.4", letterSpacing: "0em", fontWeight: "600" },
        ],
        h4: [
          "18px",
          { lineHeight: "1.4", letterSpacing: "0em", fontWeight: "600" },
        ],
        h5: [
          "16px",
          { lineHeight: "1.5", letterSpacing: "0em", fontWeight: "500" },
        ],
        h6: [
          "14px",
          { lineHeight: "1.5", letterSpacing: "0.01em", fontWeight: "500" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "1.6", letterSpacing: "0em", fontWeight: "400" },
        ],
        "body-md": [
          "16px",
          { lineHeight: "1.5", letterSpacing: "0em", fontWeight: "400" },
        ],
        "body-sm": [
          "14px",
          { lineHeight: "1.5", letterSpacing: "0em", fontWeight: "400" },
        ],
        caption: [
          "12px",
          { lineHeight: "1.4", letterSpacing: "0.01em", fontWeight: "500" },
        ],
        label: [
          "10px",
          { lineHeight: "1.2", letterSpacing: "0.05em", fontWeight: "700" },
        ],
        code: [
          "14px",
          { lineHeight: "1.5", letterSpacing: "0em", fontWeight: "400" },
        ],
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
        floating: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        ease: "cubic-bezier(0.25, 0.1, 0.25, 1.0)",
      },
    },
  },
  plugins: [],
};
