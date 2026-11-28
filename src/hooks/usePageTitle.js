import { useEffect } from 'react'

/** Keeps the document title in step with the current route. */
export function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title
      ? `${title} — Horizon Properties`
      : 'Horizon Properties — Exceptional Homes & Investments'
    return () => {
      document.title = previous
    }
  }, [title])
}
