/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0B0C10',
          800: '#15171e',
          700: '#1F2833',
        },
        accent: {
          blue: '#45A29E',
          neon: '#66FCF1',
          violet: '#8B5CF6',
        }
      },
      boxShadow: {
        'soft-glow': '0 0 15px rgba(102, 252, 241, 0.15)',
        'elevated': '0 20px 40px -10px rgba(0,0,0,0.5)',
        'inner-dark': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.4)',
        'inner-light': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
