/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:     '#08090C',
        secondary:   '#0D1117',
        surface:     '#10151B',
        surfaceHigh: '#171C22',
        cyan:        '#22D3EE',
        cyanLight:   '#67E8F9',
        cyanDark:    '#0891B2',
        cyanDim:     'rgba(34,211,238,0.12)',
        offwhite:    '#E5F4F7',
        muted:       '#B0BEC5',
        faint:       '#65717A',
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
      },
    },
  },
  plugins: [],
}
