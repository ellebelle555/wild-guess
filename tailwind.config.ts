import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body:    ["DM Sans", "sans-serif"],
        sans:    ["DM Sans", "sans-serif"],
        mono:    ["Courier New", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        input:  "hsl(var(--input))",
        ring:   "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* ── Electric Natural accent palette ── */
        "cc-green": "#2dff8f",  /* aurora1 — primary CTA, correct answer */
        "cc-blue":  "#3dd9f5",  /* aurora2 — timer, glacier */
        "cc-lime":  "#b8f050",  /* aurora3 — gradient partner */
        "cc-ember": "#ffb347",  /* Did You Know cards ONLY */
        "cc-bloom": "#ff7eb3",  /* player avatars, optional accent */
        /* ── Player avatar colors ── */
        player: {
          terracotta: "hsl(var(--player-terracotta))",
          ocean:      "hsl(var(--player-ocean))",
          ochre:      "hsl(var(--player-ochre))",
          forest:     "hsl(var(--player-forest))",
          plum:       "hsl(var(--player-plum))",
          coral:      "hsl(var(--player-coral))",
          teal:       "hsl(var(--player-teal))",
          amber:      "hsl(var(--player-amber))",
          indigo:     "hsl(var(--player-indigo))",
          rose:       "hsl(var(--player-rose))",
        },
        signal: {
          green: "hsl(var(--signal-green))",
          grey:  "hsl(var(--warm-grey))",
        },
      },
      borderRadius: {
        sm:   "8px",    /* badges, pills, nav buttons */
        md:   "12px",   /* inputs, small cards */
        lg:   "14px",   /* primary buttons */
        xl:   "18px",   /* standard cards */
        "2xl": "20px",  /* choice/option cards */
        "3xl": "24px",  /* screen frames */
        full: "9999px", /* pills, avatars, timer */
      },
      boxShadow: {
        "glow-green": "0 0 28px rgba(45,255,143,0.22)",
        "glow-blue":  "0 0 20px rgba(61,217,245,0.18)",
        "glow-ember": "0 0 22px rgba(255,179,71,0.22)",
        "winner":     "0 0 44px rgba(45,255,143,0.22)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to:   { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to:   { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        float:            "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
