import { Search } from 'lucide-react'
import { useState } from 'react'
import { useItems } from '../../api/queries'
import type { Temple } from '../../api/types'
import { EmptyNotice, ErrorNotice } from '../../components/Notice'
import { CartBar } from '../cart/CartBar'
import { ProductCard } from './ProductCard'

const grid = 'mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4'

export function Catalogue({ temple }: { temple: Temple }) {
  const [search, setSearch] = useState('')
  const itemsQuery = useItems(temple.id)
  const available = itemsQuery.data?.filter((item) => item.active) ?? []
  const term = search.trim().toLowerCase()
  const matches = available.filter(
    (item) => item.name.toLowerCase().includes(term) || item.nameMl.includes(term),
  )

  return (
    <section
      id="catalogue"
      tabIndex={-1}
      aria-labelledby="catalogue-heading"
      className="scroll-mt-8 outline-none"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h2 id="catalogue-heading" className="text-3xl sm:text-[2.75rem] sm:leading-tight">
            Prasadam at <span className="text-lotus">{temple.place}</span>
          </h2>
          <p className="mt-2 text-soft">
            {temple.name}, {temple.district}
          </p>
        </div>
        <div className="w-full sm:w-80">
          <label htmlFor="item-search" className="mb-1.5 block font-semibold">
            Search prasadam
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              size={22}
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-lotus"
            />
            <input
              id="item-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
              placeholder="English or മലയാളം"
              className="field rounded-full pl-12"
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
        <div className="mt-8">
          <ErrorNotice message={itemsQuery.error.message} onRetry={() => itemsQuery.refetch()} />
        </div>
      ) : available.length === 0 ? (
        <div className="mt-8">
          <EmptyNotice title="No prasadam is available here right now">
            Please choose another temple.
          </EmptyNotice>
        </div>
      ) : matches.length === 0 ? (
        <div className="mt-8">
          <EmptyNotice title={`Nothing matches “${search.trim()}”`}>
            <button type="button" className="btn btn-outline mt-3" onClick={() => setSearch('')}>
              Show all prasadam
            </button>
          </EmptyNotice>
        </div>
      ) : (
        <ul className={grid}>
          {matches.map((item) => (
            <ProductCard key={item.id} item={item} />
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
        <div key={index} className="flex overflow-hidden rounded-3xl border border-rule sm:flex-col">
          <div className="w-[36%] shrink-0 bg-blush sm:aspect-square sm:w-auto" />
          <div className="h-52 flex-1 space-y-4 p-5">
            <div className="h-6 w-3/4 rounded-full bg-blush" />
            <div className="h-5 w-1/2 rounded-full bg-blush" />
            <div className="h-8 w-2/3 rounded-full bg-blush" />
          </div>
        </div>
      ))}
    </div>
  )
}
