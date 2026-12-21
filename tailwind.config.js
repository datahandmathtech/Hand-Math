/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1528',
          light: '#16243E',
          dark: '#060D1A',
        },
        offwhite: {
          DEFAULT: '#F8FAFC',
          pure: '#FFFFFF',
          dark: '#F1F5F9',
        },
        electric: {
          DEFAULT: '#1E4FF0',
          deep: '#1034A6',
          soft: '#EFF4FF',
          glow: 'rgba(30, 79, 240, 0.25)',
        },
        amberbrand: {
          DEFAULT: '#FFC42F',
          deep: '#D97706',
        },
        gold: {
          DEFAULT: '#475569',
          glow: 'rgba(71, 85, 105, 0.25)',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"DM"', 'sans-serif'],
        body: ['"DM"', 'Inter', 'sans-serif'],
        signature: ['"Pen"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(30, 79, 240, 0.1)' },
          '100%': { boxShadow: '0 0 24px rgba(30, 79, 240, 0.35)' },
        }
      }
    },
  },
  plugins: [],
}
