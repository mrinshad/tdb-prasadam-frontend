import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { QuantityControl } from '../cart/QuantityControl'
import { ItemPicture } from './ItemPicture'

const LOW_STOCK = 5

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) return <span className="font-semibold text-laterite">Out of stock</span>
  if (stock <= LOW_STOCK) {
    return <span className="font-semibold text-laterite">Only {stock} left</span>
  }
  return <span>{stock} available</span>
}

export function ItemRow({ item }: { item: Item }) {
  const soldOut = item.stock === 0
  return (
    <li className="flex gap-4 border-b border-rule py-4">
      <ItemPicture name={item.name} className={`size-18 shrink-0 ${soldOut ? 'opacity-50 grayscale' : ''}`} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl">{item.name}</h3>
          <p className="shrink-0 text-xl font-bold tabular-nums">{formatRupees(item.price)}</p>
        </div>
        <div className="flex items-baseline justify-between gap-3 text-base text-soft">
          <p lang="ml">{item.nameMl}</p>
          <p className="shrink-0">per {item.unit.toLowerCase()}</p>
        </div>
        <p className="mt-1.5 flex flex-wrap gap-x-4 text-base text-soft">
          <StockLabel stock={item.stock} />
          {!soldOut && <span>Limit {item.maxPerOrder} per order</span>}
        </p>
        <div className="mt-3">
          <QuantityControl item={item} />
        </div>
      </div>
    </li>
  )
}
