import type { Config } from "tailwindcss";

// Farver og skrifter er aflæst fra CRM'ets side »I dag« og skal erstattes af
// CRM'ets egne designvariabler, når de er tilgængelige.
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          soft: "#90b0ef",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
          tint: "#f7e8e9",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        lead: "#434a54",
        faint: "#728095",
        line: "#eaeff5",
        warm: "#fffdfb",
        kbd: "#e9eff6",
        assistant: "#e8563f",
        success: { DEFAULT: "#18794e", tint: "#e0f3ea" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 8px)",
        sm: "calc(var(--radius) - 12px)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 33, 46, 0.04), 0 16px 28px -18px rgba(23, 33, 46, 0.22)",
        soft: "0 1px 2px rgba(23, 33, 46, 0.06)",
      },
    },
  },
  plugins: [],
} satisfies Config;
