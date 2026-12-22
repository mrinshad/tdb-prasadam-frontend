import { Link } from 'react-router'
import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { priceCart } from './cart'
import { useCart } from './CartContext'

/** Cart quantity and total, kept in view while browsing. */
export function CartBar({ items }: { items: Item[] }) {
  const { cart, count } = useCart()
  if (count === 0) return null
  return (
    <section
      aria-label="Your cart"
      className="on-leaf sticky bottom-0 z-10 -mx-4 mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-4 border-brass-light bg-leaf px-4 py-3 text-white sm:mx-0 sm:px-6"
    >
      <p aria-live="polite" className="text-xl">
        {count} {count === 1 ? 'item' : 'items'},{' '}
        <strong className="tabular-nums">{formatRupees(priceCart(cart.lines, items).total)}</strong>
      </p>
      <Link to="/checkout" className="btn bg-brass-light text-ink hover:bg-white">
        View cart and order
      </Link>
    </section>
  )
}
