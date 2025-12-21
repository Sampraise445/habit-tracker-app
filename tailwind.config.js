/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#030014',
        secondary: '#151312',
        light: {
          100: '#D6C6FF',
          200: '#ABB5D8',
          300: '#9CA4AB',
        },
        dark: {
          100: '#221F3d',
          200: '30f0d23',
        },
        accent: '#AB8BFF',
      }

    },
  },
  plugins: [],
}