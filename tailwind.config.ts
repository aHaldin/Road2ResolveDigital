import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#101525",
          800: "#1C2237",
          700: "#2A314A"
        },
        sand: {
          50: "#FAFAF7",
          100: "#F3F1EB",
          200: "#E8E4DA"
        },
        accent: {
          500: "#24B0A0",
          600: "#1C9185",
          700: "#14726A"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 21, 37, 0.12)",
        card: "0 12px 24px rgba(16, 21, 37, 0.08)"
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
