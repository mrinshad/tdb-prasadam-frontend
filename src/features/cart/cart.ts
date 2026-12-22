import type { Item } from '../../api/types'

export interface CartLine {
  itemId: string
  quantity: number
}

/** Holds only ids and quantities. Prices and stock always come from the API. */
export interface Cart {
  templeId: string
  lines: CartLine[]
}

export type CartAction =
  | { type: 'setQuantity'; templeId: string; itemId: string; quantity: number }
  | { type: 'clear' }

export const emptyCart: Cart = { templeId: '', lines: [] }

export function cartReducer(cart: Cart, action: CartAction): Cart {
  if (action.type === 'clear') return emptyCart
  const { templeId, itemId, quantity } = action
  // A cart only ever holds items from one temple.
  const lines = cart.templeId === templeId ? cart.lines : []
  if (quantity < 1) return { templeId, lines: lines.filter((line) => line.itemId !== itemId) }
  return lines.some((line) => line.itemId === itemId)
    ? { templeId, lines: lines.map((line) => (line.itemId === itemId ? { itemId, quantity } : line)) }
    : { templeId, lines: [...lines, { itemId, quantity }] }
}

/** Accepts only well-formed saved data; anything else is dropped. */
export function parseCart(saved: string | null): Cart {
  try {
    const data = JSON.parse(saved ?? '')
    if (typeof data?.templeId !== 'string' || !Array.isArray(data.lines)) return emptyCart
    const quantities = new Map<string, number>()
    for (const line of data.lines) {
      if (typeof line?.itemId === 'string' && Number.isSafeInteger(line.quantity) && line.quantity > 0) {
        quantities.set(line.itemId, line.quantity)
      }
    }
    return {
      templeId: data.templeId,
      lines: Array.from(quantities, ([itemId, quantity]) => ({ itemId, quantity })),
    }
  } catch {
    return emptyCart
  }
}

export function maxQuantity(item: Item): number {
  return item.active ? Math.min(item.stock, item.maxPerOrder) : 0
}

/** Why a cart line cannot be ordered as it stands, or undefined if it can. */
export function lineProblem(item: Item | undefined, quantity: number): string | undefined {
  if (!item?.active) return 'No longer available. Remove it to continue.'
  if (item.stock === 0) return 'Now out of stock. Remove it to continue.'
  if (quantity > item.stock) return `Only ${item.stock} left. Reduce the quantity to continue.`
  if (quantity > item.maxPerOrder) {
    return `The limit is ${item.maxPerOrder} per order. Reduce the quantity to continue.`
  }
}

export function priceCart(lines: CartLine[], items: Item[]) {
  const rows = lines.map(({ itemId, quantity }) => {
    const item = items.find((candidate) => candidate.id === itemId)
    return {
      itemId,
      quantity,
      item,
      total: item?.active ? item.price * quantity : 0,
      problem: lineProblem(item, quantity),
    }
  })
  return { rows, total: rows.reduce((sum, row) => sum + row.total, 0) }
}
