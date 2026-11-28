import { useCallback, useEffect, useRef } from 'react'
import PropertyCard from './PropertyCard.jsx'
import { ChevronLeft, ChevronRight } from './Icons.jsx'

/**
 * Horizontal filmstrip with pointer-drag, touch swipe, snap alignment,
 * arrow buttons and keyboard support. Arrows wrap around at either end.
 */
export default function PropertyCarousel({ properties, label = 'Featured properties' }) {
  const trackRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const suppressClick = useRef(0)

  const scrollByPage = useCallback((direction) => {
    const track = trackRef.current
    if (!track) return
    const first = track.firstElementChild
    const gap = parseFloat(getComputedStyle(track).columnGap || '24') || 24
    const step = first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8
    const max = track.scrollWidth - track.clientWidth

    if (direction > 0 && track.scrollLeft >= max - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }
    if (direction < 0 && track.scrollLeft <= 8) {
      track.scrollTo({ left: max, behavior: 'smooth' })
      return
    }
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }, [])

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const track = trackRef.current
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false,
      pointerId: event.pointerId,
    }
    track.classList.add('is-dragging')
    try {
      track.setPointerCapture?.(event.pointerId)
    } catch {
      /* pointer already released — dragging still works via move events */
    }
  }

  const onPointerMove = (event) => {
    if (!drag.current.active) return
    const track = trackRef.current
    const delta = event.clientX - drag.current.startX
    if (Math.abs(delta) > 5) drag.current.moved = true
    track.scrollLeft = drag.current.startScroll - delta
  }

  const endDrag = () => {
    if (!drag.current.active) return
    const track = trackRef.current
    drag.current.active = false
    track.classList.remove('is-dragging')
    if (drag.current.moved) suppressClick.current = Date.now() + 120
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const preventNativeDrag = (event) => event.preventDefault()
    track.addEventListener('dragstart', preventNativeDrag)
    return () => track.removeEventListener('dragstart', preventNativeDrag)
  }, [])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByPage(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByPage(-1)
    }
  }

  const onClickCapture = (event) => {
    if (Date.now() < suppressClick.current) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <div className="carousel">
      <div
        className="carousel-track"
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
      >
        {properties.map((property, index) => (
          <div className="carousel-item" key={property.slug} aria-label={`${index + 1} of ${properties.length}`}>
            <PropertyCard property={property} priority={index === 0} />
          </div>
        ))}
      </div>

      <div className="container carousel-foot">
        <p className="carousel-hint">
          <span className="carousel-hint__line" aria-hidden="true" />
          {properties.length} residences · drag or swipe to explore
        </p>
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={() => scrollByPage(-1)}
            aria-label="Previous properties"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="carousel-btn"
            onClick={() => scrollByPage(1)}
            aria-label="Next properties"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
