/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#1a1d23',
          secondary: '#232831',
          tertiary: '#2d333d',
        },
        border: {
          DEFAULT: '#353b47',
          subtle: '#2a2f38',
        },
        text: {
          primary: '#e4e6eb',
          secondary: '#a8adb8',
          muted: '#6b7280',
        },
        accent: {
          DEFAULT: '#7aa2f7',
          hover: '#91b3ff',
        },
        easy: {
          bg: '#1e3a2a',
          fg: '#86d9a7',
        },
        med: {
          bg: '#3d3320',
          fg: '#e0c068',
        },
        hard: {
          bg: '#3d2424',
          fg: '#e08585',
        },
        tier: {
          s: '#e06c75',
          a: '#d19a66',
          b: '#e5c07b',
          c: '#98c379',
          x: '#c678dd',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
