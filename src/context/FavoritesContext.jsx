import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'horizon:favorites'
const FavoritesContext = createContext(null)

const readStored = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(readStored)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      /* storage unavailable — favourites stay in memory for this session */
    }
  }, [ids])

  const toggle = useCallback((slug) => {
    setIds((current) =>
      current.includes(slug) ? current.filter((id) => id !== slug) : [...current, slug],
    )
  }, [])

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      isFavorite: (slug) => ids.includes(slug),
      toggle,
    }),
    [ids, toggle],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
