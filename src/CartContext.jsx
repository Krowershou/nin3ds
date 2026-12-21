import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nin3d-cart')) || [] } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem('nin3d-cart', JSON.stringify(items)) } catch { /* ignore */ }
  }, [items])

  const value = useMemo(() => ({
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    add: (id, qty = 1) => setItems((prev) => {
      const f = prev.find((i) => i.id === id)
      return f ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...prev, { id, qty }]
    }),
    remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
