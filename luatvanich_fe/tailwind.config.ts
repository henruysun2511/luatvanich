import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          hover: "hsl(var(--primary-hover))",
          soft: "hsl(var(--primary-soft))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        surface: {
          DEFAULT: "hsl(var(--surface))",
          alt: "hsl(var(--surface-alt))",
        },
        // Hệ màu Nhận diện Thương hiệu Vạn Ích (Vanich Royal Palette - synced with globals.css)
        vanich: {
          navy: {
            DEFAULT: "rgb(var(--vanich-navy-rgb) / <alpha-value>)",
            deep: "rgb(var(--vanich-navy-deep-rgb) / <alpha-value>)",
            dark: "rgb(var(--vanich-navy-dark-rgb) / <alpha-value>)",
            midnight: "rgb(var(--vanich-navy-midnight-rgb) / <alpha-value>)",
            light: "rgb(var(--vanich-navy-light-rgb) / <alpha-value>)",
            mid: "rgb(var(--vanich-navy-mid-rgb) / <alpha-value>)",
            card: "rgb(var(--vanich-navy-card-rgb) / <alpha-value>)",
          },
          gold: {
            DEFAULT: "rgb(var(--vanich-gold-rgb) / <alpha-value>)",
            light: "rgb(var(--vanich-gold-light-rgb) / <alpha-value>)",
            soft: "rgb(var(--vanich-gold-soft-rgb) / <alpha-value>)",
            wash: "rgb(var(--vanich-gold-wash-rgb) / <alpha-value>)",
            warm: "rgb(var(--vanich-gold-warm-rgb) / <alpha-value>)",
            dim: "rgb(var(--vanich-gold-dim-rgb) / <alpha-value>)",
            dark: "rgb(var(--vanich-gold-dark-rgb) / <alpha-value>)",
            bronze: "rgb(var(--vanich-gold-bronze-rgb) / <alpha-value>)",
            hover: "rgb(var(--vanich-gold-hover-rgb) / <alpha-value>)",
          },
          red: {
            DEFAULT: "rgb(var(--vanich-red-rgb) / <alpha-value>)",
            bright: "rgb(var(--vanich-red-bright-rgb) / <alpha-value>)",
            hover: "rgb(var(--vanich-red-hover-rgb) / <alpha-value>)",
            dark: "rgb(var(--vanich-red-dark-rgb) / <alpha-value>)",
            deep: "rgb(var(--vanich-red-deep-rgb) / <alpha-value>)",
            crimson: "rgb(var(--vanich-red-crimson-rgb) / <alpha-value>)",
            warm: "rgb(var(--vanich-red-warm-rgb) / <alpha-value>)",
            rust: "rgb(var(--vanich-red-rust-rgb) / <alpha-value>)",
            outline: "rgb(var(--vanich-red-outline-rgb) / <alpha-value>)",
          },
          paper: {
            DEFAULT: "rgb(var(--vanich-paper-rgb) / <alpha-value>)",
            alt: "rgb(var(--vanich-paper-alt-rgb) / <alpha-value>)",
            warm: "rgb(var(--vanich-paper-warm-rgb) / <alpha-value>)",
            bright: "rgb(var(--vanich-paper-bright-rgb) / <alpha-value>)",
            ivory: "rgb(var(--vanich-paper-ivory-rgb) / <alpha-value>)",
            cream: "rgb(var(--vanich-paper-cream-rgb) / <alpha-value>)",
            soft: "rgb(var(--vanich-paper-soft-rgb) / <alpha-value>)",
            hover: "rgb(var(--vanich-paper-hover-rgb) / <alpha-value>)",
            pale: "rgb(var(--vanich-paper-pale-rgb) / <alpha-value>)",
          },
          line: {
            DEFAULT: "rgb(var(--vanich-line-rgb) / <alpha-value>)",
            soft: "rgb(var(--vanich-line-soft-rgb) / <alpha-value>)",
            warm: "rgb(var(--vanich-line-warm-rgb) / <alpha-value>)",
          },
          ink: {
            DEFAULT: "rgb(var(--vanich-ink-rgb) / <alpha-value>)",
            soft: "rgb(var(--vanich-ink-soft-rgb) / <alpha-value>)",
            brown: "rgb(var(--vanich-ink-brown-rgb) / <alpha-value>)",
          },
          mute: {
            DEFAULT: "rgb(var(--vanich-mute-rgb) / <alpha-value>)",
            slate: "rgb(var(--vanich-mute-slate-rgb) / <alpha-value>)",
            mid: "rgb(var(--vanich-mute-mid-rgb) / <alpha-value>)",
            light: "rgb(var(--vanich-mute-light-rgb) / <alpha-value>)",
            ice: "rgb(var(--vanich-ice-rgb) / <alpha-value>)",
            "ice-soft": "rgb(var(--vanich-ice-soft-rgb) / <alpha-value>)",
            "ice-dim": "rgb(var(--vanich-ice-dim-rgb) / <alpha-value>)",
            steel: "rgb(var(--vanich-steel-rgb) / <alpha-value>)",
            pale: "rgb(var(--vanich-pale-rgb) / <alpha-value>)",
            frost: "rgb(var(--vanich-frost-rgb) / <alpha-value>)",
          },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        royal: ["var(--font-royal)", "Georgia", "serif"],
        hanzi: ["var(--font-hanzi)", "serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "radar-pulse": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(3.2)", opacity: "0" },
        },
        "dash-flow": {
          to: { strokeDashoffset: "-240" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "radar-pulse": "radar-pulse 3s ease-out infinite",
        "dash-flow": "dash-flow 14s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
