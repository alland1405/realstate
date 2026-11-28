import { Link } from 'react-router-dom'

/**
 * The Horizon mark: a minimal architectural glyph (roofline + horizon)
 * drawn in champagne, paired with a tracked wordmark.
 */
export default function Logo({ asLink = true, className = '' }) {
  const content = (
    <>
      <svg
        className="logo-mark"
        viewBox="0 0 34 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M4 27h26" strokeLinecap="square" />
        <path d="M8 27V12.5L17 7l9 5.5V27" />
        <path d="M14 27v-8h6v8" />
        <path d="M4 20h4M26 20h4" opacity="0.55" strokeLinecap="square" />
      </svg>
      <span className="logo-text">
        <span className="logo-name">HORIZON</span>
        <span className="logo-sub">PROPERTIES</span>
      </span>
    </>
  )

  if (!asLink) {
    return <span className={`logo ${className}`}>{content}</span>
  }

  return (
    <Link to="/" className={`logo ${className}`} aria-label="Horizon Properties — home">
      {content}
    </Link>
  )
}
