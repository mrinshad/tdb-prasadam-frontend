import { ArrowRight, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router'
import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { priceCart } from './cart'
import { useCart } from './CartContext'
import { useLanguage } from '../../lib/language'

/** Cart quantity and total, kept in view while browsing. */
export function CartBar({ items }: { items: Item[] }) {
  const { ml, t } = useLanguage()
  const { cart, count } = useCart()
  if (count === 0) return null
  return (
    <section
      aria-label={t('Your cart')}
      className="on-plum sticky bottom-3 z-10 -mx-2 mt-8 flex items-center justify-between gap-3 rounded-full bg-plum p-2 pl-5 text-white shadow-lift sm:bottom-6 sm:mx-auto sm:max-w-xl sm:pl-6"
    >
      <p aria-live="polite" className="flex items-center gap-3 leading-tight">
        <ShoppingBag aria-hidden="true" className="text-marigold max-[23rem]:hidden" />
        <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
          <strong className="text-xl">
            {formatRupees(priceCart(cart.lines, items).total)}
          </strong>
          <span className="text-base text-white/75">
            {ml ? `${count} എണ്ണം` : `${count} ${count === 1 ? 'item' : 'items'}`}
          </span>
        </span>
      </p>
      <Link to="/checkout" className="btn bg-white px-5 whitespace-nowrap text-ink hover:bg-stone">
        {t('View cart and order')}
        <ArrowRight aria-hidden="true" size={20} className="max-sm:hidden" />
      </Link>
    </section>
  )
}
