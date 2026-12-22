import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { QuantityControl } from '../cart/QuantityControl'
import { ProductImage } from './ProductImage'

const LOW_STOCK = 5

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) return <span className="chip bg-ink text-white">Out of stock</span>
  if (stock <= LOW_STOCK) return <span className="chip bg-amber-tint text-amber">Only {stock} left</span>
  return <span className="chip bg-leaf-tint text-leaf">{stock} available</span>
}

/** Picture beside the details on phones, above them on wider screens. */
export function ProductCard({ item }: { item: Item }) {
  const soldOut = item.stock === 0
  return (
    <li className="flex overflow-hidden rounded-3xl border border-rule bg-white transition-shadow duration-300 hover:shadow-lift sm:flex-col">
      <div className="flex w-[36%] shrink-0 items-center bg-blush sm:w-auto">
        <ProductImage item={item} className={`w-full ${soldOut ? 'opacity-45 grayscale' : ''}`} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-xl tracking-tight">{item.name}</h3>
        <p lang="ml" className="text-soft">
          {item.nameMl}
        </p>
        <p className="mt-2 text-base text-soft">
          <span className="text-2xl font-bold tracking-tight text-ink tabular-nums">
            {formatRupees(item.price)}
          </span>{' '}
          per {item.unit.toLowerCase()}
        </p>
        <p className="mt-2 mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-soft">
          <StockLabel stock={item.stock} />
          {!soldOut && <span>Limit {item.maxPerOrder} per order</span>}
        </p>
        <div className="mt-auto">
          <QuantityControl item={item} />
        </div>
      </div>
    </li>
  )
}
