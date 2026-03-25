/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink:     '#050f1a',
        navy:    '#071428',
        jungle:  '#082d1c',
        deep:    '#0c3a25',
        gold:    '#f5b520',
        amber:   '#e8870c',
        copper:  '#d4521a',
        honey:   '#fcd059',
        emerald: '#00a86b',
        teal:    '#0ab5a0',
        jade:    '#1dbd7a',
        cream:   '#fef9f0',
        sand:    '#f4eddf',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Outfit', 'system-ui', 'sans-serif'],
        accent:  ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      keyframes: {
        floatBadge: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        glowRing: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(245,181,32,0.5)' },
          '50%': { boxShadow: '0 0 0 16px rgba(245,181,32,0)' },
        },
      },
      animation: {
        'float-badge': 'floatBadge 3s ease-in-out infinite',
        'glow-ring': 'glowRing 2.5s ease-out infinite',
      },
    },
  },
  plugins: [],
};
