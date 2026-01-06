/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary dark navy blue from source
        primary: {
          DEFAULT: '#1a2856',
          dark: '#0f1a3a',
          light: '#2a3a6a',
        },
        // Accent teal/cyan color
        accent: {
          DEFAULT: '#4ecdc4',
          dark: '#3dbdb4',
          light: '#6eddd6',
        },
        // Text colors
        navy: '#1a2856',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
