/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07090a",
          900: "#0b0e0f",
          800: "#111516",
          700: "#181d1f"
        },
        mint: {
          300: "#d7ffad",
          400: "#c5ff78",
          500: "#a8f04f"
        },
        coral: {
          400: "#ff8a74",
          500: "#ff765f"
        },
        ice: {
          400: "#86c5ff"
        }
      },
      opacity: {
        15: "0.15",
        18: "0.18",
        22: "0.22",
        26: "0.26",
        28: "0.28",
        32: "0.32",
        35: "0.35",
        38: "0.38",
        42: "0.42",
        45: "0.45",
        48: "0.48",
        52: "0.52",
        55: "0.55",
        65: "0.65",
        85: "0.85",
        92: "0.92"
      },      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif"
        ],
        display: [
          "Inter",
          "Avenir Next",
          "SF Pro Display",
          "PingFang SC",
          "sans-serif"
        ],
        mono: ["SFMono-Regular", "Cascadia Code", "Consolas", "monospace"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(197, 255, 120, 0.16)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.34)"
      },
      keyframes: {
        "toast-in": {
          from: { opacity: "0", transform: "translate3d(18px, -8px, 0) scale(.96)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" }
        },
        "toast-out": {
          from: { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" },
          to: { opacity: "0", transform: "translate3d(16px, -6px, 0) scale(.96)" }
        },
        "float-soft": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" }
        },
        "marquee": {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" }
        }
      },
      animation: {
        "toast-in": "toast-in .36s cubic-bezier(.16,1,.3,1) both",
        "toast-out": "toast-out .2s ease both",
        "float-soft": "float-soft 7s ease-in-out infinite",
        marquee: "marquee 28s linear infinite"
      }
    }
  },
  plugins: []
};