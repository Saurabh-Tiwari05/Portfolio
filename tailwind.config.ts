import type { Config } from "tailwindcss";

const rgb = (variable: string) => `rgb(var(--${variable}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        // =====================================
        // LIGHT SURFACES
        // =====================================

        "bg-light": rgb("bg-light-rgb"),
        "bg-card": rgb("bg-card-rgb"),
        "bg-light-card": rgb("bg-card-rgb"),
        "panel-light": rgb("panel-light-rgb"),

        // =====================================
        // DARK SURFACES
        // =====================================

        "bg-dark": rgb("bg-dark-rgb"),
        "bg-dark-card": rgb("bg-dark-card-rgb"),
        "panel-dark": rgb("panel-dark-rgb"),

        // =====================================
        // TYPOGRAPHY
        // =====================================

        "text-dark": rgb("text-dark-rgb"),
        "text-muted": rgb("text-muted-rgb"),
        "text-dark-muted": rgb("text-muted-rgb"),

        "text-light": rgb("text-light-rgb"),
        "text-light-muted": rgb("text-light-muted-rgb"),
        "text-light-dim": rgb("text-light-dim-rgb"),

        // =====================================
        // BORDERS
        // =====================================

        "border-light": "var(--border-light)",
        "border-light-strong": "var(--border-light-strong)",

        "border-dark": "var(--border-dark)",
        "border-dark-strong": "var(--border-dark-strong)",

        // =====================================
        // ACCENT COLORS
        // =====================================

        accent: rgb("accent-rgb"),

        "accent-hover": rgb("accent-hover-rgb"),
        "accent-gold": rgb("accent-rgb"),

        "accent-soft": "var(--accent-soft)",
        "accent-soft-strong": "var(--accent-soft-strong)",

        // Readable accent text on light surfaces
        "accent-text": rgb("accent-text-rgb"),

        // Text displayed over accent backgrounds
        "accent-ink": rgb("accent-ink-rgb"),

        // =====================================
        // THEME-AWARE BUTTONS
        // =====================================

        "primary-button": rgb("primary-button-rgb"),

        "primary-button-ink": rgb("primary-button-ink-rgb"),

        "primary-hover": rgb("primary-hover-rgb"),

        // =====================================
        // BRAND COLORS
        // =====================================

        burgundy: rgb("plum-rgb"),
        plum: rgb("plum-rgb"),

        "accent-burgundy": rgb("plum-rgb"),

        "accent-burgundy-soft": "var(--accent-burgundy-soft)",

        "accent-burgundy-border": "var(--accent-burgundy-border)",

        // =====================================
        // LEGACY COMPATIBILITY
        // =====================================

        champagne: rgb("panel-light-rgb"),
        ivory: rgb("bg-light-rgb"),

        forest: rgb("bg-dark-rgb"),

        "forest-surface": rgb("panel-dark-rgb"),

        "warm-gray": rgb("text-muted-rgb"),

        "near-black": "var(--near-black)",
      },

      // =====================================
      // TYPOGRAPHY
      // =====================================

      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],

        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],

        script: ["Sacramento", "cursive"],

        mono: ['"Space Mono"', "ui-monospace", "monospace"],

        heading: ['"Playfair Display"', "Georgia", "serif"],

        body: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },

      letterSpacing: {
        widest2: "0.2em",
      },

      // =====================================
      // ANIMATION KEYFRAMES
      // =====================================

      keyframes: {
        blink: {
          "0%,100%": {
            opacity: "1",
          },

          "50%": {
            opacity: "0.3",
          },
        },

        rotateStamp: {
          to: {
            transform: "rotate(360deg)",
          },
        },

        mascotPopBounce: {
          "0%": {
            transform: "translateY(0) scale(1)",
          },

          "35%": {
            transform: "translateY(-28px) scale(1.08) rotate(-2deg)",
          },

          "65%": {
            transform: "translateY(-14px) scale(1.04) rotate(1deg)",
          },

          "100%": {
            transform: "translateY(0) scale(1) rotate(0)",
          },
        },

        badgeFloat: {
          "0%,100%": {
            transform: "translateY(0)",
          },

          "50%": {
            transform: "translateY(-8px)",
          },
        },

        borderBeam: {
          "0%,100%": {
            backgroundPosition: "0% 50%",
          },

          "50%": {
            backgroundPosition: "100% 50%",
          },
        },

        portraitReveal: {
          from: {
            opacity: "0",
            transform: "scale(1.025)",
          },

          to: {
            opacity: "1",
            transform: "scale(1)",
          },
        },

        themeMenuIn: {
          from: {
            opacity: "0",
            transform: "translateY(-6px) scale(0.98)",
          },

          to: {
            opacity: "1",
            transform: "translateY(0) scale(1)",
          },
        },
      },

      // =====================================
      // ANIMATION UTILITIES
      // =====================================

      animation: {
        blink: "blink 1.8s infinite",

        rotateStamp: "rotateStamp 22s linear infinite",

        badgeFloat: "badgeFloat 4s ease-in-out infinite",

        borderBeam: "borderBeam 3s ease infinite",

        mascotPopBounce:
          "mascotPopBounce 0.55s cubic-bezier(0.34,1.56,0.64,1) both",

        portraitReveal: "portraitReveal 0.45s ease-out both",

        themeMenuIn: "themeMenuIn 0.2s ease-out both",
      },
    },
  },

  plugins: [],
} satisfies Config;
