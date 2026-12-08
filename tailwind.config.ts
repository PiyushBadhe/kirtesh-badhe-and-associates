import type { Config } from 'tailwindcss';

// Colours REPLACE Tailwind's defaults (not extend), so only palette tokens exist.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      brand: {
        forest: '#002015', // deepest green: page bands, header
        pine: '#033021', // hero panel green
        green: '#084E2C', // lifted green: surfaces, hover fills
        mist: '#EDEBEC', // light page background, light text
        bronze: '#A67729', // deep gold: rules, rings (decorative on light backgrounds)
        gold: '#F4C56D', // gold: buttons, accents (text only on dark greens)
        champagne: '#E7D499', // pale gold highlight
        silver: '#B0AFB4', // silver: borders, rims
      },
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px',
      '5xl': '3840px',
    },
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
