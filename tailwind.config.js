/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0A0D11',
          raised: '#12161C',
          panel: '#171C23',
          hairline: '#262D37',
        },
        ink: {
          DEFAULT: '#F1F4F7',
          dim: '#8B95A5',
          faint: '#5A6472',
        },
        sport: {
          athletics: '#FF4B3E',
          basketball: '#FF9F1C',
          f1: '#7B61FF',
          football: '#2FD672',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest2: '.22em',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.25 },
        },
      },
      animation: {
        ticker: 'ticker 38s linear infinite',
        pulseDot: 'pulseDot 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
