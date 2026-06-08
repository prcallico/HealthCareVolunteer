/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary palette from design system
        mint:       '#29ABE2',
        'mint-dim': 'rgba(41,171,226,0.09)',
        navy:       '#3C3C64',
        gold:       '#D4820A',
        coral:      '#D44035',
        // Text
        'brand-text':   '#2A2A52',
        'brand-muted':  '#6A6A98',
        // Backgrounds
        'bg-base':  '#FFFFFF',
        'bg2':      '#EFF8FD',
        'bg3':      '#DEF1FB',
        // Borders
        'border-1': 'rgba(41,171,226,0.16)',
        'border-2': 'rgba(41,171,226,0.35)',
        // Legacy aliases kept for any components using old names
        'brand-blue':  '#29ABE2',
        'brand-navy':  '#3C3C64',
        'brand-teal':  '#29ABE2',
        'brand-green': '#29ABE2',
        'brand-gold':  '#D4820A',
        'brand-light': '#EFF8FD',
        'brand-dark':  '#2A2A52',
      },
      fontFamily: {
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        accent:  ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      boxShadow: {
        'mint-sm': '0 2px 16px rgba(41,171,226,0.08)',
        'mint-md': '0 4px 24px rgba(41,171,226,0.12)',
        'mint-lg': '0 8px 36px rgba(41,171,226,0.20)',
        'mint-btn':'0 4px 24px rgba(41,171,226,0.32)',
      },
      borderRadius: {
        'xl2': '20px',
        'xl3': '24px',
        'xl4': '28px',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.4', transform: 'scale(0.75)' },
        },
      },
      animation: {
        fadeUp:  'fadeUp 0.55s ease both',
        fadeIn:  'fadeIn 0.4s ease both',
        blink:   'blink 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
