import { useEffect } from 'react'

/** Locks page scroll while an overlay (menu, modal, lightbox) is open. */
export function useBodyLock(active) {
  useEffect(() => {
    if (!active) return undefined
    document.body.classList.add('is-locked')
    return () => document.body.classList.remove('is-locked')
  }, [active])
}

/** Closes an overlay on Escape. */
export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return undefined
    const handler = (event) => {
      if (event.key === 'Escape') onEscape()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [active, onEscape])
}
