import { useQuery } from '@tanstack/react-query'
import { Search } from 'lucide-react'
import { useState } from 'react'
import { getItems } from '../../api/mockApi'
import type { Temple } from '../../api/types'
import { EmptyNotice, ErrorNotice } from '../../components/Notice'
import { ItemRow } from './ItemRow'
import { templePhotos } from './templePhotos'

export function Catalogue({ temple }: { temple: Temple }) {
  const [search, setSearch] = useState('')
  const itemsQuery = useQuery({
    // Keyed by temple, so a slow response for another temple is never shown here.
    queryKey: ['items', temple.id],
    queryFn: () => getItems(temple.id),
  })

  const photo = templePhotos[temple.id]
  const available = itemsQuery.data?.filter((item) => item.active) ?? []
  const term = search.trim().toLowerCase()
  const matches = available.filter(
    (item) => item.name.toLowerCase().includes(term) || item.nameMl.includes(term),
  )

  return (
    <section aria-labelledby="catalogue-heading">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b-2 border-leaf pb-4">
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-end">
          {photo && (
            <img
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={450}
              className="aspect-5/2 w-full rounded-sm object-cover sm:aspect-video sm:w-60"
            />
          )}
          <div>
            <h2 id="catalogue-heading" className="text-2xl">
              Prasadam at {temple.place}
            </h2>
            <p className="text-soft">
              {temple.name}, {temple.district}
            </p>
          </div>
        </div>
        <div className="w-full sm:w-72">
          <label htmlFor="item-search" className="mb-1 block font-semibold">
            Search prasadam
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-3 left-3 text-soft" />
            <input
              id="item-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
              className="field pl-11"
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
        <LoadingRows />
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
        <ul className="gap-x-12 lg:grid lg:grid-cols-2">
          {matches.map((item) => (
            <ItemRow key={item.id} item={item} />
          ))}
        </ul>
      )}
    </section>
  )
}

function LoadingRows() {
  return (
    <div aria-hidden="true" className="animate-pulse gap-x-12 lg:grid lg:grid-cols-2">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="flex gap-4 border-b border-rule py-4">
          <div className="size-18 shrink-0 rounded-full bg-sand" />
          <div className="flex-1 space-y-3 pt-1">
            <div className="h-5 w-1/2 bg-sand" />
            <div className="h-4 w-1/3 bg-sand" />
          </div>
        </div>
      ))}
    </div>
  )
}
