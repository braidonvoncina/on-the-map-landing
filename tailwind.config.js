/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:           '#C8DFE0',
          'bg-deep':    '#B0CDD0',
          cream:        '#F8F3EB',
          surface:      '#F8FDFD',
          text:         '#1A2535',
          muted:        '#5B6E7F',
          accent:       '#6B8FD4',
          'accent-dark':'#4F72BC',
          'accent-soft':'#EEF2FA',
          peach:        '#F5B8A0',
          'peach-soft': '#FDF0EB',
          border:       '#B0CDD0',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body:    ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        card:       '0 4px 24px rgba(40, 100, 110, 0.10)',
        'card-hover':'0 10px 40px rgba(40, 100, 110, 0.18)',
        btn:        '0 2px 12px rgba(107, 143, 212, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
