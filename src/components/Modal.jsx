import { useEffect, useRef } from 'react'
import { useBodyLock, useEscape } from '../hooks/useOverlay.js'
import { Close } from './Icons.jsx'

/** Accessible dialog: scroll lock, Escape to close, focus trap and restore. */
export default function Modal({ eyebrow, title, subtitle, onClose, children }) {
  const panelRef = useRef(null)
  const previousFocus = useRef(null)

  useBodyLock(true)
  useEscape(true, onClose)

  useEffect(() => {
    previousFocus.current = document.activeElement
    const target = panelRef.current?.querySelector('input, select, textarea')
    if (target) target.focus()
    else panelRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return
      const focusables = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previousFocus.current?.focus?.()
    }
  }, [])

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close dialog">
          <Close />
        </button>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id="modal-title" className="modal__title">
          {title}
        </h2>
        {subtitle && <p className="modal__sub">{subtitle}</p>}
        {children}
      </div>
    </div>
  )
}
