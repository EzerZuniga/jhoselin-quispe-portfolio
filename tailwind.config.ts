import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{astro,html,md,mdx,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        heading: token("heading"),
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        border: token("border"),
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
        primary: {
          DEFAULT: token("primary"),
          strong: token("primary-strong"),
          light: token("primary-light"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        dark: {
          DEFAULT: token("dark"),
          deep: token("dark-deep"),
        },
        success: token("success"),
        warning: token("warning"),
        error: token("error"),
      },
      fontFamily: {
        sans: ["Roboto", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        heading: ["Montserrat", "Roboto", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      maxWidth: {
        container: "1140px",
      },
      boxShadow: {
        card: "0 4px 10px -2px rgba(11, 31, 58, 0.1), 0 20px 40px -10px rgba(11, 31, 58, 0.2)",
        "card-sm": "0 2px 6px rgba(11, 31, 58, 0.06), 0 10px 24px -8px rgba(11, 31, 58, 0.14)",
        nav: "0 1px 0 rgba(11, 31, 58, 0.06), 0 8px 24px -8px rgba(11, 31, 58, 0.16)",
        glow: "0 4px 6px -1px rgba(31, 108, 214, 0.25), 0 10px 24px -4px rgba(45, 132, 251, 0.4)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out both",
        "fade-up": "fadeUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
