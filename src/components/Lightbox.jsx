import { useCallback, useEffect, useRef } from 'react'
import { useBodyLock, useEscape } from '../hooks/useOverlay.js'
import { ChevronLeft, ChevronRight, Close } from './Icons.jsx'

/** Fullscreen photograph viewer with keyboard navigation. */
export default function Lightbox({ images, index, name, onChange, onClose }) {
  const closeRef = useRef(null)
  const total = images.length

  useBodyLock(true)
  useEscape(true, onClose)

  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange])
  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange])

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [next, prev])

  // Keep keyboard focus inside the viewer while it is open.
  useEffect(() => {
    const onTab = (event) => {
      if (event.key !== 'Tab') return
      const dialog = document.querySelector('.lightbox')
      if (!dialog) return
      const focusables = dialog.querySelectorAll('button')
      if (focusables.length === 0) return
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
    document.addEventListener('keydown', onTab)
    return () => document.removeEventListener('keydown', onTab)
  }, [])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${name} — fullscreen gallery`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="lightbox__bar">
        <p>
          {name} <span aria-hidden="true">—</span> {index + 1} / {total}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery">
          <Close />
        </button>
      </div>

      <div className="lightbox__stage">
        <button type="button" className="lightbox__nav" onClick={prev} aria-label="Previous photograph">
          <ChevronLeft />
        </button>
        <img
          key={images[index]}
          src={`${images[index]}?auto=format&fit=crop&w=1800&q=80`}
          alt={`${name} — photograph ${index + 1}`}
        />
        <button type="button" className="lightbox__nav" onClick={next} aria-label="Next photograph">
          <ChevronRight />
        </button>
      </div>

      <div className="lightbox__thumbs">
        {images.map((image, thumbIndex) => (
          <button
            key={image}
            type="button"
            className={thumbIndex === index ? 'is-active' : ''}
            onClick={() => onChange(thumbIndex)}
            aria-label={`Show photograph ${thumbIndex + 1}`}
            aria-pressed={thumbIndex === index}
          >
            <img src={`${image}?auto=format&fit=crop&w=200&q=60`} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}
