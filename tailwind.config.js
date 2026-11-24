/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#061325",
          900: "#0a2342",
          800: "#0f3460",
          700: "#164478",
          600: "#1d5896",
          500: "#2563eb",
          100: "#e0e7ff",
          50: "#f0f4ff",
        },
        nautical: {
          gold: "#d97706",
          goldHover: "#b45309",
          goldLight: "#f59e0b",
          cyan: "#0284c7",
          cyanDark: "#0369a1",
          emerald: "#059669",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(10, 35, 66, 0.08)",
        card: "0 10px 30px -4px rgba(10, 35, 66, 0.06)",
        hover: "0 20px 40px -6px rgba(10, 35, 66, 0.12)",
      },
    },
  },
  plugins: [],
};
