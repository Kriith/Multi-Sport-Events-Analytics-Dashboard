/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: 'rgb(var(--c-base) / <alpha-value>)',
          raised: 'rgb(var(--c-base-raised) / <alpha-value>)',
          panel: 'rgb(var(--c-base-panel) / <alpha-value>)',
          hairline: 'rgb(var(--c-hairline) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          dim: 'rgb(var(--c-ink-dim) / <alpha-value>)',
          faint: 'rgb(var(--c-ink-faint) / <alpha-value>)',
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
    },
  },
  plugins: [],
}
