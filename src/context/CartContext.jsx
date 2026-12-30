import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './contexts'

const CART_STORAGE_KEY = 'footwear_world_cart'

function loadCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [items])

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === CART_STORAGE_KEY) {
        setItems(loadCart())
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const value = useMemo(() => {
    const addToCart = (product, size, quantity = 1) => {
      const resolvedSize = size || product.defaultSize || 'US 9'
      setItems((prev) => {
        const key = `${product.id}-${resolvedSize}`
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }
        return [...prev, { key, product, size: resolvedSize, quantity }]
      })
    }

    const removeFromCart = (key) => {
      setItems((prev) => prev.filter((item) => item.key !== key))
    }

    const updateQuantity = (key, quantity) => {
      if (quantity <= 0) {
        removeFromCart(key)
        return
      }
      setItems((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
      )
    }

    const clearCart = () => setItems([])

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.product.price || 0) * item.quantity,
      0,
    )

    return {
      items,
      totalItems,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
