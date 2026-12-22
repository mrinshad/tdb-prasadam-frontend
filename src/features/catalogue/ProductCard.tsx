import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { QuantityControl } from '../cart/QuantityControl'
import { ProductImage } from './ProductImage'
import { useLanguage } from '../../lib/language'

const LOW_STOCK = 5

function StockLabel({ stock }: { stock: number }) {
  const { ml, t } = useLanguage()
  if (stock === 0) return <span className="font-semibold text-alert">{t('Out of stock')}</span>
  if (stock <= LOW_STOCK) return <span className="font-semibold text-amber">{ml ? `${stock} എണ്ണം മാത്രം` : `Only ${stock} left`}</span>
  return <span className="text-leaf">{ml ? `${stock} എണ്ണം ലഭ്യം` : `${stock} available`}</span>
}

export function ProductCard({ item }: { item: Item }) {
  const { ml, t } = useLanguage()
  const soldOut = item.stock === 0
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-rule bg-white transition-shadow duration-300 hover:shadow-lift">
      <ProductImage item={item} className={soldOut ? 'opacity-50 grayscale' : ''} />
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-lg tracking-tight sm:text-xl">{ml ? item.nameMl : item.name}</h3>
        <p lang={ml ? 'en' : 'ml'} className="text-base text-soft">
          {ml ? item.name : item.nameMl}
        </p>
        <p className="mt-2 text-base text-soft">
          <span className="text-[1.375rem] font-bold tracking-tight text-ink sm:text-2xl">
            {formatRupees(item.price)}
          </span>{' '}
          <span className="whitespace-nowrap">{ml ? t(item.unit.toLowerCase()) : `per ${item.unit.toLowerCase()}`}</span>
        </p>
        <p className="mt-1 mb-4 flex flex-wrap justify-between gap-x-3 text-[0.9375rem] text-soft">
          <StockLabel stock={item.stock} />
          <span>{ml ? `പരമാവധി ${item.maxPerOrder} എണ്ണം` : `Limit ${item.maxPerOrder} per order`}</span>
        </p>
        <div className="mt-auto">
          <QuantityControl item={item} />
        </div>
      </div>
    </li>
  )
}
