import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Identidade Buffet São Paulo: grafite (ink), vermelho da marca (accent) e off-white
        ink: { DEFAULT: '#262422', deep: '#181716', soft: '#3A3734' },
        offwhite: '#F6F3EE',
        linen: '#EDE7DE',
        accent: { DEFAULT: '#B2302B', light: '#E58A7F', dark: '#962823' },
        grafite: { DEFAULT: '#2A2826', soft: '#625D57' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.32em', wide2: '0.18em' },
      maxWidth: { site: '1320px' },
      transitionTimingFunction: { lux: 'cubic-bezier(.22,.61,.36,1)' },
      keyframes: {
        pageIn: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        heroZoom: { from: { transform: 'scale(1.08)' }, to: { transform: 'scale(1)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        scrollLine: { '0%': { transform: 'scaleY(0)', transformOrigin: 'top' }, '50%': { transform: 'scaleY(1)', transformOrigin: 'top' }, '51%': { transformOrigin: 'bottom' }, '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' } },
      },
      animation: {
        pageIn: 'pageIn .7s cubic-bezier(.22,.61,.36,1) backwards',
        heroZoom: 'heroZoom 2.6s cubic-bezier(.22,.61,.36,1) both',
        fadeIn: 'fadeIn .35s ease both',
        scrollLine: 'scrollLine 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
