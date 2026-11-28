import { useState } from 'react'
import SmartImage from './SmartImage.jsx'
import { ChevronLeft, ChevronRight } from './Icons.jsx'

/**
 * Property gallery: one large frame, arrow + thumbnail navigation and a
 * fullscreen viewer. The first photograph is eagerly loaded.
 */
export default function Gallery({ images, name, onOpen }) {
  const [index, setIndex] = useState(0)
  const total = images.length

  const next = () => setIndex((current) => (current + 1) % total)
  const prev = () => setIndex((current) => (current - 1 + total) % total)

  return (
    <div className="gallery">
      <div className="gallery-main">
        <button
          type="button"
          className="gallery-main__frame"
          onClick={() => onOpen(index)}
          aria-label={`Open fullscreen gallery for ${name}, image ${index + 1} of ${total}`}
        >
          <SmartImage
            key={images[index]}
            src={images[index]}
            alt={`${name} — photograph ${index + 1}`}
            priority={index === 0}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="gallery-main__img"
          />
          <span className="gallery-main__hint">View fullscreen</span>
        </button>

        <div className="gallery-controls">
          <button type="button" onClick={prev} aria-label="Previous photograph">
            <ChevronLeft />
          </button>
          <span className="gallery-counter">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button type="button" onClick={next} aria-label="Next photograph">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="gallery-thumbs" role="group" aria-label="Photograph thumbnails">
        {images.map((image, thumbIndex) => (
          <button
            key={image}
            type="button"
            className={`gallery-thumb ${thumbIndex === index ? 'is-active' : ''}`}
            onClick={() => setIndex(thumbIndex)}
            aria-label={`Show photograph ${thumbIndex + 1}`}
            aria-pressed={thumbIndex === index}
          >
            <SmartImage src={image} alt="" sizes="140px" widths={[160, 280, 400]} />
          </button>
        ))}
      </div>
    </div>
  )
}
