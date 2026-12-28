/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep earthy foundations
        bark: {
          950: '#15100c',
          900: '#1d1712',
          800: '#2a2119',
          700: '#3a2e22',
          600: '#4d3d2e',
        },
        // Warm ivory surfaces
        ivory: {
          50: '#faf7f0',
          100: '#f3ede0',
          200: '#e7dcc6',
          300: '#d6c8ab',
        },
        // Muted gold accent
        gold: {
          300: '#e0c285',
          400: '#d3ad66',
          500: '#c9a45c',
          600: '#a98444',
          700: '#87672f',
        },
        // Spice-inspired warm tones
        spice: {
          400: '#c96f3f',
          500: '#b45a2e',
          600: '#9a4722',
        },
        chilli: {
          500: '#a4321f',
          600: '#8a2818',
        },
        // Natural greens
        leaf: {
          500: '#5c7444',
          600: '#485c35',
          700: '#374627',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
