import { createContext, useContext, useEffect, useState } from 'react'
import { loadJSON, saveJSON } from './storage'

const CartContext = createContext(null)
const KEY = 'iguanagains-cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadJSON(KEY, []))
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    saveJSON(KEY, items)
  }, [items])

  const addItem = (product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === product.id)
      return found
        ? prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { product, qty: 1 }]
    })

  const removeItem = (productId) =>
    setItems((prev) => prev.filter((i) => i.product.id !== productId))

  const updateQty = (productId, qty) =>
    setItems((prev) =>
      qty < 1
        ? prev.filter((i) => i.product.id !== productId)
        : prev.map((i) => (i.product.id === productId ? { ...i, qty } : i)),
    )

  const clear = () => setItems([])
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  const value = {
    items, addItem, removeItem, updateQty, clear, total, count,
    isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
