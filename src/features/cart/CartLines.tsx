import { CircleAlert, Trash2 } from 'lucide-react'
import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { ProductImage } from '../catalogue/ProductImage'
import { priceCart } from './cart'
import { useCart } from './CartContext'
import { QuantityControl } from './QuantityControl'

export function CartLines({ items }: { items: Item[] }) {
  const { cart, removeLine } = useCart()

  return (
    <ul className="divide-y divide-rule rounded-3xl border border-rule bg-white px-4 sm:px-6">
      {priceCart(cart.lines, items).rows.map(({ itemId, item, quantity, total, problem }) => {
        const name = item?.name ?? 'Unknown item'
        return (
          <li key={itemId} className="flex gap-4 py-5 sm:gap-6">
            {item && <ProductImage item={item} className="size-20 shrink-0 rounded-2xl sm:size-28" />}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl tracking-tight">{name}</h3>
                <p className="text-xl font-bold tabular-nums">{formatRupees(total)}</p>
              </div>
              {item && (
                <p className="mt-1 text-base text-soft">
                  {quantity} × {formatRupees(item.price)} per {item.unit.toLowerCase()}
                </p>
              )}
              {problem && (
                <p className="mt-2 flex gap-2 font-semibold text-alert">
                  <CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" />
                  <span>{problem}</span>
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 max-sm:-ml-24 max-sm:mt-5">
                {item && item.active && item.stock > 0 && (
                  <div className="w-48">
                    <QuantityControl item={item} />
                  </div>
                )}
                <button
                  type="button"
                  aria-label={`Remove ${name} from cart`}
                  className="btn ml-auto px-3 text-base text-soft hover:bg-alert-tint hover:text-alert"
                  onClick={() => removeLine(itemId)}
                >
                  <Trash2 aria-hidden="true" size={20} />
                  Remove
                </button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
