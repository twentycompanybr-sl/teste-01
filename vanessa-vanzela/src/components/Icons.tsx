import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M4 12h15M14 6.5 19.5 12 14 17.5" /></svg>
)
export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>
)
export const ChevronLeft = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M15 5.5 8.5 12l6.5 6.5" /></svg>
)
export const ChevronRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M9 5.5 15.5 12 9 18.5" /></svg>
)
export const Plus = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M12 5v14M5 12h14" /></svg>
)
export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Expand = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
)
export const MapPin = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></svg>
)
export const Camera = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2L9.3 5h5.4l1.6 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" /><circle cx="12" cy="12.8" r="3.3" /></svg>
)
export const Quote = (p: P) => (
  <svg viewBox="0 0 48 36" aria-hidden="true" fill="currentColor" {...p}><path d="M0 36V22.5C0 10.6 6.1 3.1 18.4 0l2 4.3C13.6 6.6 10.3 10.8 10 17h9v19zm27 0V22.5C27 10.6 33.1 3.1 45.4 0l2 4.3C40.6 6.6 37.3 10.8 37 17h9v19z" /></svg>
)
export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" stroke="none" /></svg>
)
export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
  </svg>
)
