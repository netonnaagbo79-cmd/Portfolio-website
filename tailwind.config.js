/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF3DC',
          100: '#F6E7BC',
          200: '#EFD896',
          300: '#E6C464',
          400: '#DCB24C',
          500: '#D4AF37',
          600: '#B5922B',
          700: '#917423',
          800: '#6C571E',
          900: '#4A3B17',
        },
        black: {
          DEFAULT: '#0A0A0A',
          50: '#141414',
          100: '#101010',
          200: '#0D0D0D',
          300: '#0A0A0A',
          400: '#070707',
          500: '#050505',
        },
        diamond: {
          50: '#FFFEFA',
          100: '#FFFDF5',
          200: '#FAF7EC',
          300: '#F2EEE0',
          400: '#E4DFCE',
        },
      },
      fontFamily: {
        body: ['Manrope', 'Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'Manrope', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(212, 175, 55, 0.15)',
        'gold-glow-lg': '0 0 80px rgba(212, 175, 55, 0.22)',
        card: '0 20px 60px -20px rgba(0, 0, 0, 0.55)',
        'card-gold': '0 20px 60px -20px rgba(212, 175, 55, 0.28)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212, 175, 55, 0.14), transparent 70%)',
        'gold-linear': 'linear-gradient(135deg, #E6C464 0%, #D4AF37 45%, #917423 100%)',
        'hero-ambient':
          'radial-gradient(ellipse 55% 45% at 75% 30%, rgba(212, 175, 55, 0.12), transparent 65%), radial-gradient(ellipse 40% 40% at 15% 80%, rgba(212, 175, 55, 0.07), transparent 60%)',
      },
      letterSpacing: {
        widest2: '0.28em',
      },
    },
  },
  plugins: [],
};
