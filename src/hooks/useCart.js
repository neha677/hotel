import { useCallback, useMemo, useState } from 'react'

export function useCart() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = useCallback((menuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.menuItemId === menuItem.id)
      if (existing) {
        return prev.map((item) =>
          item.menuItemId === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [
        ...prev,
        {
          menuItemId: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: 1,
        },
      ]
    })
  }, [])

  const updateQuantity = useCallback((menuItemId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeFromCart = useCallback((menuItemId) => {
    setCartItems((prev) => prev.filter((item) => item.menuItemId !== menuItemId))
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  )

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  return {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    total,
    itemCount,
  }
}
