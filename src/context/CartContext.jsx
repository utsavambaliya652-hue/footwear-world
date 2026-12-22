import { useMemo, useState } from 'react'
import { CartContext } from './contexts'

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const value = useMemo(() => {
    const addToCart = (product, size, quantity = 1) => {
      setItems((prev) => {
        const key = `${product.id}-${size}`
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }
        return [...prev, { key, product, size, quantity }]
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
