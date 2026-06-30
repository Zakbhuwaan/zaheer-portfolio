/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          primary:  '#0C0E14',
          secondary: '#131720',
          tertiary:  '#1A2030',
          elevated:  '#1F2A3C',
        },
        text: {
          primary:   '#E8EDF5',
          secondary: '#94A3B8',
          muted:     '#475569',
          code:      '#7DD3FC',
        },
        accent: {
          DEFAULT: '#2563EB',
          light:   '#60A5FA',
          hover:   '#1D4ED8',
        },
        border: {
          DEFAULT: '#1E2D45',
          hover:   '#2D4163',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        display: ['4rem',  { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        heading: ['3rem',  { lineHeight: '1.15', letterSpacing: '-0.025em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.5s ease-out',
      },
    },
  },
  plugins: [],
}
