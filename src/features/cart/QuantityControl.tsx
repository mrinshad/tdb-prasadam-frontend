import { Minus, Plus } from 'lucide-react'
import { useRef } from 'react'
import type { Item } from '../../api/types'
import { maxQuantity } from './cart'
import { useCart } from './CartContext'
import { useLanguage } from '../../lib/language'

export function QuantityControl({ item }: { item: Item }) {
  const { ml } = useLanguage()
  const { cart, setQuantity } = useCart()
  const addButton = useRef<HTMLButtonElement>(null)
  const quantity = cart.lines.find((line) => line.itemId === item.id)?.quantity ?? 0
  const max = maxQuantity(item)
  const atMax = quantity >= max
  const addLabel = ml
    ? `${item.nameMl} ${quantity > 0 ? 'ഒരെണ്ണം കൂടി' : 'കാർട്ടിൽ'} ചേർക്കുക`
    : `${quantity > 0 ? 'Add one more' : 'Add to cart:'} ${item.name}`

  function reduce() {
    setQuantity(item, quantity - 1)
    // This button disappears at zero, so hand keyboard focus to "Add to cart".
    if (quantity === 1) addButton.current?.focus()
  }

  return (
    <div>
      <div className={`flex items-center rounded-full ${quantity > 0 ? '-mx-2 bg-stone sm:mx-0' : ''}`}>
        {quantity > 0 && (
          <>
            <button
              type="button"
              aria-label={ml ? `${item.nameMl} ഒരെണ്ണം കുറയ്ക്കുക` : `Remove one ${item.name}`}
              className="btn btn-outline size-12 shrink-0 px-0 max-sm:size-11 max-sm:min-h-11"
              onClick={reduce}
            >
              <Minus aria-hidden="true" size={20} />
            </button>
            <span className="flex-1 text-center font-semibold max-sm:text-sm whitespace-nowrap">
              {ml ? `${quantity} എണ്ണം` : `${quantity} in cart`}
            </span>
          </>
        )}
        {/* One element for both states, so focus stays put after the first press. */}
        <button
          ref={addButton}
          type="button"
          aria-label={addLabel}
          disabled={max === 0}
          aria-disabled={atMax}
          className={`btn aria-disabled:cursor-not-allowed aria-disabled:bg-rule aria-disabled:text-soft ${quantity > 0 ? 'btn-primary size-12 shrink-0 px-0 max-sm:size-11 max-sm:min-h-11' : 'btn-quiet w-full px-2 whitespace-nowrap max-sm:gap-1.5'}`}
          onClick={() => !atMax && setQuantity(item, quantity + 1)}
        >
          {max > 0 && <Plus aria-hidden="true" size={20} />}
          {quantity === 0 &&
            (ml ? (
              <span>
                <span className="max-sm:hidden">കാർട്ടിൽ </span>ചേർക്കുക
              </span>
            ) : (
              'Add to cart'
            ))}
        </button>
      </div>
      <p aria-live="polite" className="text-base text-amber not-empty:mt-2">
        {quantity > 0 &&
          quantity === max &&
          (item.maxPerOrder <= item.stock
            ? ml
              ? `ഒരു ഓർഡറിൽ പരമാവധി ${max} എണ്ണം.`
              : `You have reached the limit of ${max} per order.`
            : ml
              ? `ശേഷിക്കുന്ന ${max} എണ്ണവും ചേർത്തു.`
              : `You have all ${max} that are left.`)}
      </p>
    </div>
  )
}
