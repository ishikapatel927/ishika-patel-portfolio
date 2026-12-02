/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        porcelain: {
          50: '#FEFDFB',
          100: '#FDF9F6',
          200: '#FAF1EC',
          300: '#F4E4DC',
        },
        plum: {
          950: '#1A0D20',
          900: '#271530',
          800: '#3D2446',
          700: '#593F63',
          500: '#7E6588',
          400: '#9F88A8',
        },
        berry: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          800: '#9D174D',
        },
        orchid: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
        },
      },
      boxShadow: {
        'soft-rose': '0 12px 36px -10px rgba(190, 24, 93, 0.12), 0 4px 14px -4px rgba(39, 21, 48, 0.06)',
        'glow-rose': '0 14px 34px -6px rgba(219, 39, 119, 0.25)',
        'glow-orchid': '0 14px 34px -6px rgba(147, 51, 234, 0.22)',
      },
      animation: {
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
        'petal-drift': 'petalDrift 14s ease-in-out infinite',
      },
      keyframes: {
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        petalDrift: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(12px, -14px) scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
};
