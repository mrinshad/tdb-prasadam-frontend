import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { priceCart } from './cart'
import { useCart } from './CartContext'
import { QuantityControl } from './QuantityControl'

export function CartLines({ items }: { items: Item[] }) {
  const { cart, removeLine } = useCart()
  const { rows, total } = priceCart(cart.lines, items)

  return (
    <>
      <ul className="border-t-2 border-leaf">
        {rows.map(({ itemId, item, quantity, total: lineTotal, problem }) => {
          const name = item?.name ?? 'Unknown item'
          return (
            <li key={itemId} className="border-b border-rule py-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl">{name}</h3>
                <p className="text-xl font-bold tabular-nums">{formatRupees(lineTotal)}</p>
              </div>
              {item && (
                <p className="text-base text-soft">
                  {quantity} × {formatRupees(item.price)} per {item.unit.toLowerCase()}
                </p>
              )}
              {problem && <p className="mt-1 font-semibold text-laterite">{problem}</p>}
              <div className="mt-3 flex flex-wrap items-start justify-between gap-2">
                {item && item.active && item.stock > 0 && <QuantityControl item={item} />}
                <button
                  type="button"
                  aria-label={`Remove ${name} from cart`}
                  className="min-h-12 px-2 font-semibold text-laterite underline underline-offset-4"
                  onClick={() => removeLine(itemId)}
                >
                  Remove
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="flex items-baseline justify-between py-4 text-2xl font-bold">
        <span>Total</span>
        <span className="tabular-nums">{formatRupees(total)}</span>
      </p>
      <p className="text-base text-soft">No payment is taken on this website.</p>
    </>
  )
}
