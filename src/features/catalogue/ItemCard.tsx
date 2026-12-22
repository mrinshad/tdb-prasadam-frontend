import type { Item } from '../../api/types'
import { formatRupees } from '../../lib/money'
import { QuantityControl } from '../cart/QuantityControl'
import { ItemPicture } from './ItemPicture'

const LOW_STOCK = 5

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) return <span className="font-semibold text-alert">Out of stock</span>
  if (stock <= LOW_STOCK) return <span className="font-semibold text-alert">Only {stock} left</span>
  return <span className="font-semibold text-leaf">{stock} available</span>
}

export function ItemCard({ item }: { item: Item }) {
  const soldOut = item.stock === 0
  return (
    <li className="flex flex-col">
      <ItemPicture
        name={item.name}
        className={`aspect-square w-full rounded-2xl ${soldOut ? 'opacity-60 grayscale' : ''}`}
      />
      <h3 className="mt-3 text-xl sm:text-2xl">{item.name}</h3>
      <p lang="ml" className="text-soft">
        {item.nameMl}
      </p>
      <p className="mt-1.5">
        <span className="text-2xl font-bold tabular-nums">{formatRupees(item.price)}</span>{' '}
        <span className="text-base whitespace-nowrap text-soft">per {item.unit.toLowerCase()}</span>
      </p>
      <p className="mt-1 mb-4 flex flex-col text-base text-soft">
        <StockLabel stock={item.stock} />
        {!soldOut && <span>Limit {item.maxPerOrder} per order</span>}
      </p>
      <div className="mt-auto">
        <QuantityControl item={item} />
      </div>
    </li>
  )
}
