import { useMemo, useState } from 'react'
import { WishlistContext } from './contexts'

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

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

    const isInWishlist = (productId) =>
      items.some((item) => item.id === productId)

    return {
      items,
      totalItems: items.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
    }
  }, [items])

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}
