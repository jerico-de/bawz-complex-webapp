import { useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { CartContext } from "./cart-context"
import type { CartItem } from "./cart-context"

const KEY = "bawz.cart"

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartItem[]
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      total: items.reduce((sum, i) => sum + i.price, 0),
      open,
      setOpen,
      has: (id: string) => items.some((i) => i.sessionId === id),
      add: (item: CartItem) =>
        setItems((prev) => (prev.some((i) => i.sessionId === item.sessionId) ? prev : [...prev, item])),
      remove: (id: string) => setItems((prev) => prev.filter((i) => i.sessionId !== id)),
      clear: () => setItems([]),
    }),
    [items, open],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}