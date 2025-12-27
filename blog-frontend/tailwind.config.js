/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        background: "#f9fafb",
        foreground: "#111827",
        muted: "#6b7280",
        border: "#e5e7eb",
      },
    },
  },
  plugins: [],
};
