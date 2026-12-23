import { createContext, useContext } from "react"

export type CartItem = {
  sessionId: string
  name: string
  date: string
  startTime: string
  instructorName: string
  room: string
  price: number
}

export type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  open: boolean
  setOpen: (open: boolean) => void
  has: (sessionId: string) => boolean
  add: (item: CartItem) => void
  remove: (sessionId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}