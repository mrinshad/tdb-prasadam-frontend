import { createContext, use, useEffect, useReducer, type ReactNode } from 'react'
import type { Item } from '../../api/types'
import { readStorage, writeStorage } from '../../lib/storage'
import { cartReducer, maxQuantity, parseCart, type Cart } from './cart'

const STORAGE_KEY = 'prasadam.cart'

interface CartValue {
  cart: Cart
  /** Total number of units in the cart. */
  count: number
  /** Keeps the quantity within stock and the purchase limit. Zero removes the item. */
  setQuantity: (item: Item, quantity: number) => void
  removeLine: (itemId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, null, () => parseCart(readStorage(STORAGE_KEY)))

  useEffect(() => writeStorage(STORAGE_KEY, JSON.stringify(cart)), [cart])

  const value: CartValue = {
    cart,
    count: cart.lines.reduce((sum, line) => sum + line.quantity, 0),
    setQuantity: (item, quantity) =>
      dispatch({
        type: 'setQuantity',
        templeId: item.templeId,
        itemId: item.id,
        quantity: Math.min(quantity, maxQuantity(item)),
      }),
    removeLine: (itemId) =>
      dispatch({ type: 'setQuantity', templeId: cart.templeId, itemId, quantity: 0 }),
    clearCart: () => dispatch({ type: 'clear' }),
  }
  return <CartContext value={value}>{children}</CartContext>
}

export function useCart(): CartValue {
  const value = use(CartContext)
  if (!value) throw new Error('useCart must be used inside CartProvider')
  return value
}
