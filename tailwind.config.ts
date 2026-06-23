import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary brand palette — Filipino earth tones
        terracotta: {
          50:  '#fdf5f0',
          100: '#fbe8dc',
          200: '#f5cdb5',
          300: '#edac87',
          400: '#e38056',
          500: '#d9623a',
          600: '#c44e2c',
          700: '#a33c25',
          800: '#843224',
          900: '#6b2c22',
          950: '#3a1410',
        },
        cream: {
          50:  '#fefdf8',
          100: '#fdf9ec',
          200: '#faf1d1',
          300: '#f5e4a6',
          400: '#eed172',
          500: '#e5bc48',
          600: '#d4a033',
          700: '#b17e27',
          800: '#906327',
          900: '#775226',
          950: '#432c12',
        },
        forest: {
          50:  '#f1f7f2',
          100: '#deeddf',
          200: '#bfdbc3',
          300: '#94c09c',
          400: '#659e72',
          500: '#457f53',
          600: '#346542',
          700: '#2b5136',
          800: '#25412d',
          900: '#1f3626',
          950: '#0f1e15',
        },
        ukay: {
          bg:      '#fefdf8',
          bgDark:  '#1a1510',
          card:    '#fffef5',
          cardDark:'#252016',
          border:  '#e8dcc8',
          borderDk:'#3a3020',
        },
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
        display: ['"Baloo 2"', '"Plus Jakarta Sans"', 'ui-sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'card':     '0 2px 12px -2px rgba(139, 90, 50, 0.10), 0 1px 4px -1px rgba(139, 90, 50, 0.08)',
        'card-hover':'0 8px 32px -4px rgba(139, 90, 50, 0.18), 0 4px 12px -2px rgba(139, 90, 50, 0.12)',
        'glow':     '0 0 24px rgba(217, 98, 58, 0.35)',
      },
      animation: {
        'float':      'float 4s ease-in-out infinite',
        'slide-in-r': 'slideInRight 0.3s ease-out',
        'fade-up':    'fadeUp 0.5s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to:   { transform: 'translateX(0)',    opacity: '1' },
        },
        fadeUp: {
          from: { transform: 'translateY(16px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}

export default config
