import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { ItemPicture } from '../catalogue/ItemPicture'
import { priceCart } from './cart'
import { useCart } from './CartContext'
import { QuantityControl } from './QuantityControl'

export function CartLines({ items }: { items: Item[] }) {
  const { cart, removeLine } = useCart()
  const { rows, total } = priceCart(cart.lines, items)

  return (
    <>
      <ul className="border-t border-rule">
        {rows.map(({ itemId, item, quantity, total: lineTotal, problem }) => {
          const name = item?.name ?? 'Unknown item'
          return (
            <li key={itemId} className="flex gap-4 border-b border-rule py-5 sm:gap-6">
              <ItemPicture name={name} className="size-20 shrink-0 rounded-2xl sm:size-28" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl">{name}</h3>
                  <p className="text-xl font-bold tabular-nums">{formatRupees(lineTotal)}</p>
                </div>
                {item && (
                  <p className="text-base text-soft">
                    {quantity} × {formatRupees(item.price)} per {item.unit.toLowerCase()}
                  </p>
                )}
                {problem && <p className="mt-1 font-semibold text-alert">{problem}</p>}
                <div className="mt-3 flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                  {item && item.active && item.stock > 0 && (
                    <div className="w-40">
                      <QuantityControl item={item} />
                    </div>
                  )}
                  <button
                    type="button"
                    aria-label={`Remove ${name} from cart`}
                    className="min-h-12 font-semibold text-soft underline underline-offset-4 hover:text-alert"
                    onClick={() => removeLine(itemId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="flex items-baseline justify-between pt-5 pb-1 text-2xl font-bold">
        <span>Total</span>
        <span className="tabular-nums">{formatRupees(total)}</span>
      </p>
      <p className="text-base text-soft">No payment is taken on this website.</p>
    </>
  )
}
