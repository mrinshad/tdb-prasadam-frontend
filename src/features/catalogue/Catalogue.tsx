import { Search } from 'lucide-react'
import { useState } from 'react'
import { useItems } from '../../api/queries'
import type { Temple } from '../../api/types'
import { EmptyNotice, ErrorNotice } from '../../components/Notice'
import { CartBar } from '../cart/CartBar'
import { ItemCard } from './ItemCard'

const grid = 'mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8'

export function Catalogue({ temple }: { temple: Temple }) {
  const [search, setSearch] = useState('')
  const itemsQuery = useItems(temple.id)
  const available = itemsQuery.data?.filter((item) => item.active) ?? []
  const term = search.trim().toLowerCase()
  const matches = available.filter(
    (item) => item.name.toLowerCase().includes(term) || item.nameMl.includes(term),
  )

  return (
    <section aria-labelledby="catalogue-heading">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h2 id="catalogue-heading" className="text-3xl sm:text-4xl">
            Prasadam at {temple.place}
          </h2>
          <p className="mt-1 text-soft">
            {temple.name}, {temple.district}
          </p>
        </div>
        <div className="w-full sm:w-80">
          <label htmlFor="item-search" className="mb-1.5 block font-semibold">
            Search prasadam
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-3.5 left-4 text-kumkum" />
            <input
              id="item-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
              className="field pl-12"
            />
          </div>
        </div>
      </div>

      <p role="status" className="sr-only">
        {itemsQuery.isFetching
          ? 'Loading prasadam'
          : itemsQuery.isSuccess && `${matches.length} prasadam shown for ${temple.place}`}
      </p>

      {itemsQuery.isPending ? (
        <LoadingCards />
      ) : itemsQuery.isError ? (
        <div className="mt-6">
          <ErrorNotice message={itemsQuery.error.message} onRetry={() => itemsQuery.refetch()} />
        </div>
      ) : available.length === 0 ? (
        <EmptyNotice title="No prasadam is available here right now">
          Please choose another temple.
        </EmptyNotice>
      ) : matches.length === 0 ? (
        <EmptyNotice title={`Nothing matches “${search.trim()}”`}>
          <button type="button" className="btn btn-secondary mt-2" onClick={() => setSearch('')}>
            Show all prasadam
          </button>
        </EmptyNotice>
      ) : (
        <ul className={grid}>
          {matches.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      )}
      {itemsQuery.data && <CartBar items={itemsQuery.data} />}
    </section>
  )
}

function LoadingCards() {
  return (
    <div aria-hidden="true" className={`${grid} animate-pulse`}>
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="space-y-3">
          <div className="aspect-square rounded-2xl bg-sandal" />
          <div className="h-6 w-3/4 rounded bg-sandal" />
          <div className="h-5 w-1/2 rounded bg-sandal" />
          <div className="h-12 rounded-xl bg-sandal" />
        </div>
      ))}
    </div>
  )
}
