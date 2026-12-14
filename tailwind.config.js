/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "text-primary": "#bec0c1",
        "text-secondary": "#a4a6a8",
        "heading-foreground": "#6A1D1F",
        "background-primary": "#E9454D"
      }
    }
  },
  plugins: []
};
