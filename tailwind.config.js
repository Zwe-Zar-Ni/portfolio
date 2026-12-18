/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "text-primary": "#f2f2f2",
        "text-secondary": "#d9d9d9",
        "heading-foreground": "#6A1D1F",
        "background-primary": "#E9454D"
      }
    }
  },
  plugins: []
};
