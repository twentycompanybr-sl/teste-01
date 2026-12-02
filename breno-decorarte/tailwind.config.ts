import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        petroleo: { DEFAULT: '#20494C', deep: '#163538', soft: '#2C5A5D' },
        offwhite: '#F4F0E8',
        linen: '#EBE5D9',
        champagne: { DEFAULT: '#C4A77D', light: '#D8C3A1', dark: '#A88B60' },
        grafite: { DEFAULT: '#292B28', soft: '#5C5E58' },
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
