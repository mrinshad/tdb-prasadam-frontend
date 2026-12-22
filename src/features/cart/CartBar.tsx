import { Link } from 'react-router'
import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { ItemPicture } from '../catalogue/ItemPicture'
import { priceCart } from './cart'
import { useCart } from './CartContext'

/** Cart contents and total, kept in view while browsing. */
export function CartBar({ items }: { items: Item[] }) {
  const { cart, count } = useCart()
  if (count === 0) return null
  const { rows, total } = priceCart(cart.lines, items)
  return (
    <section
      aria-label="Your cart"
      className="on-dark sticky bottom-3 z-10 mt-12 flex items-center gap-4 rounded-2xl bg-kumkum-deep p-3 text-white shadow-[0_8px_24px_rgb(43_21_28/0.28)] sm:gap-6 sm:p-4"
    >
      <div aria-hidden="true" className="flex -space-x-4 max-sm:hidden">
        {rows.slice(0, 5).map(
          ({ item }) =>
            item && (
              <ItemPicture
                key={item.id}
                name={item.name}
                className="size-14 rounded-full border-2 border-kumkum-deep"
              />
            ),
        )}
      </div>
      <p aria-live="polite" className="mr-auto leading-tight max-sm:pl-1">
        {count} {count === 1 ? 'item' : 'items'}
        <strong className="block text-2xl tabular-nums">{formatRupees(total)}</strong>
      </p>
      <Link to="/checkout" className="btn btn-lamp sm:px-7">
        View cart and order
      </Link>
    </section>
  )
}
