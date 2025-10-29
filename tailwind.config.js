/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-color": "#1a73eb",
        "background-color": "#0f172a",
        "text-primary": "#f9fafb",
        "text-muted": "#6b7280",
      },
    },
    screens: {
      'sm': '450px',
      'md': '800px',
      'lg': '1125px',
      'xl': '1350px',
    },
  },
  corePlugins: {
    preflight: false,
  },
};
