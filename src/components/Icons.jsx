/**
 * Thin-stroke icon set. Single-line weights in the spirit of architectural
 * drawings; every icon inherits `currentColor` and sizes from CSS.
 */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export const ArrowRight = (props) => (
  <svg {...base} {...props}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
)

export const ArrowUpRight = (props) => (
  <svg {...base} {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const ChevronLeft = (props) => (
  <svg {...base} {...props}>
    <path d="m14 6-6 6 6 6" />
  </svg>
)

export const ChevronRight = (props) => (
  <svg {...base} {...props}>
    <path d="m10 6 6 6-6 6" />
  </svg>
)

export const ChevronDown = (props) => (
  <svg {...base} {...props}>
    <path d="m6 10 6 6 6-6" />
  </svg>
)

export const Phone = (props) => (
  <svg {...base} {...props}>
    <path d="M6.5 3.5h2.2l1.5 3.7-1.9 1.3a11.5 11.5 0 0 0 5.2 5.2l1.3-1.9 3.7 1.5v2.2a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
)

export const Heart = ({ filled = false, ...props }) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} {...props}>
    <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20Z" />
  </svg>
)

export const Search = (props) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
)

export const MapPin = (props) => (
  <svg {...base} {...props}>
    <path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.3" r="2.3" />
  </svg>
)

export const Bed = (props) => (
  <svg {...base} {...props}>
    <path d="M3 18v-7h18v7M3 18h18M3 11V7M6 11V9h5v2" />
  </svg>
)

export const Bath = (props) => (
  <svg {...base} {...props}>
    <path d="M4 12h16v2.5A4.5 4.5 0 0 1 15.5 19h-7A4.5 4.5 0 0 1 4 14.5V12ZM7 12V6.5A2.5 2.5 0 0 1 12 6M7 19l-1 2M17 19l1 2" />
  </svg>
)

export const Area = (props) => (
  <svg {...base} {...props}>
    <path d="M4 9V4h5M20 15v5h-5M4 4l5 5M20 20l-5-5M15 4h5v5M9 20H4v-5" />
  </svg>
)

export const Close = (props) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Menu = (props) => (
  <svg {...base} {...props}>
    <path d="M3 7h18M3 12h18M3 17h12" />
  </svg>
)

export const Check = (props) => (
  <svg {...base} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
)

export const CheckCircle = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
)

export const Star = (props) => (
  <svg {...base} fill="currentColor" stroke="none" {...props}>
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
  </svg>
)

export const Mail = (props) => (
  <svg {...base} {...props}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
)

export const Clock = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const Calendar = (props) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="5" width="17" height="15" rx="1.5" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
  </svg>
)

export const Sliders = (props) => (
  <svg {...base} {...props}>
    <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h11M19 17h1" />
    <circle cx="16" cy="7" r="1.8" />
    <circle cx="10" cy="12" r="1.8" />
    <circle cx="17" cy="17" r="1.8" />
  </svg>
)

export const Compass = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6 4.6-1.8Z" />
  </svg>
)

export const Key = (props) => (
  <svg {...base} {...props}>
    <circle cx="8" cy="8" r="4.2" />
    <path d="m11 11 9 9M16 16l2-2M18.5 18.5l2-2" />
  </svg>
)

export const Shield = (props) => (
  <svg {...base} {...props}>
    <path d="M12 3.5 19 6v5.5c0 4.3-3 7.4-7 9-4-1.6-7-4.7-7-9V6l7-2.5Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </svg>
)

export const Handshake = (props) => (
  <svg {...base} {...props}>
    <path d="m3 11 3-3 4 1 2-2 2 2 4-1 3 3M3 11l4 4 2-2M21 11l-4 4-2-2M9 15l2 2 2-2 2 2 1-1" />
  </svg>
)

export const Chart = (props) => (
  <svg {...base} {...props}>
    <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3M20 16V6" />
  </svg>
)

export const HomeIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 20V10l8-6 8 6v10" />
    <path d="M9.5 20v-5h5v5" />
  </svg>
)

export const Play = (props) => (
  <svg {...base} {...props}>
    <path d="M9 7.5v9l7-4.5-7-4.5Z" />
  </svg>
)

export const Quote = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M9.4 6C6.4 7.6 4.8 10 4.8 13.1c0 2.7 1.5 4.4 3.6 4.4 1.9 0 3.2-1.3 3.2-3.1 0-1.8-1.2-3-2.9-3-.3 0-.6 0-.8.1.4-1.6 1.6-2.9 3.2-3.8L9.4 6Zm8.6 0c-3 1.6-4.6 4-4.6 7.1 0 2.7 1.5 4.4 3.6 4.4 1.9 0 3.2-1.3 3.2-3.1 0-1.8-1.2-3-2.9-3-.3 0-.6 0-.8.1.4-1.6 1.6-2.9 3.2-3.8L18 6Z" />
  </svg>
)

export const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M6.9 8.6H3.6V20h3.3V8.6ZM5.2 3.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3.1-1.7-4.6-4-4.6-1.8 0-2.7 1-3.1 1.7V8.6H10c.1.9 0 11.4 0 11.4h3.3v-6.4c0-.3 0-.7.1-.9.3-.6.8-1.2 1.7-1.2 1.2 0 1.7.9 1.7 2.2V20h3.4v-6.6Z" />
  </svg>
)

export const Instagram = (props) => (
  <svg {...base} {...props}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const Send = (props) => (
  <svg {...base} {...props}>
    <path d="M21 3 3 10.5l6.5 2.5L12 21l9-18ZM9.5 13 21 3" />
  </svg>
)

export const Sun = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
  </svg>
)
