import { useEffect, useMemo, useState } from 'react'
import { WishlistContext } from './contexts'

const WISHLIST_STORAGE_KEY = 'footwear_world_wishlist'

function loadWishlist() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(loadWishlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [items])

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === WISHLIST_STORAGE_KEY) {
        setItems(loadWishlist())
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const value = useMemo(() => {
    const addToWishlist = (product) => {
      setItems((prev) =>
        prev.some((item) => item.id === product.id) ? prev : [...prev, product],
      )
    }

    const removeFromWishlist = (productId) => {
      setItems((prev) => prev.filter((item) => item.id !== productId))
    }

    const toggleWishlist = (product) => {
      setItems((prev) =>
        prev.some((item) => item.id === product.id)
          ? prev.filter((item) => item.id !== product.id)
          : [...prev, product],
      )
    }

    const clearWishlist = () => setItems([])

    const isInWishlist = (productId) =>
      items.some((item) => item.id === productId)

    return {
      items,
      totalItems: items.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
      isInWishlist,
    }
  }, [items])

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}
