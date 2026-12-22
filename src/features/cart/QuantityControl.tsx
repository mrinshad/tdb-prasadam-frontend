import { Minus, Plus } from 'lucide-react'
import { useRef } from 'react'
import type { Item } from '../../api/types'
import { maxQuantity } from './cart'
import { useCart } from './CartContext'

export function QuantityControl({ item }: { item: Item }) {
  const { cart, setQuantity } = useCart()
  const addButton = useRef<HTMLButtonElement>(null)
  const quantity = cart.lines.find((line) => line.itemId === item.id)?.quantity ?? 0
  const max = maxQuantity(item)
  const atMax = quantity >= max

  function reduce() {
    setQuantity(item, quantity - 1)
    // This button disappears at zero, so hand keyboard focus to "Add to cart".
    if (quantity === 1) addButton.current?.focus()
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        {quantity > 0 && (
          <>
            <button
              type="button"
              aria-label={`Remove one ${item.name}`}
              className="btn btn-secondary w-12 px-0"
              onClick={reduce}
            >
              <Minus aria-hidden="true" />
            </button>
            <span className="min-w-20 text-center font-semibold tabular-nums">{quantity} in cart</span>
          </>
        )}
        {/* One element for both states, so focus stays put after the first press. */}
        <button
          ref={addButton}
          type="button"
          aria-label={quantity > 0 ? `Add one more ${item.name}` : `Add to cart: ${item.name}`}
          disabled={max === 0}
          aria-disabled={atMax}
          className={`btn btn-primary disabled:bg-sand disabled:text-soft aria-disabled:cursor-not-allowed aria-disabled:bg-sand aria-disabled:text-soft ${quantity > 0 ? 'w-12 px-0' : ''}`}
          onClick={() => !atMax && setQuantity(item, quantity + 1)}
        >
          {quantity > 0 ? <Plus aria-hidden="true" /> : 'Add to cart'}
        </button>
      </div>
      <p aria-live="polite" className="text-base font-semibold text-laterite">
        {quantity > 0 &&
          quantity === max &&
          (item.maxPerOrder <= item.stock
            ? `You have reached the limit of ${max} per order.`
            : `You have all ${max} that are left.`)}
      </p>
    </div>
  )
}
