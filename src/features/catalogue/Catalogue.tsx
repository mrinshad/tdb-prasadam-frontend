import { Search } from 'lucide-react'
import { useState } from 'react'
import { useItems } from '../../api/queries'
import type { Temple } from '../../api/types'
import { EmptyNotice, ErrorNotice } from '../../components/Notice'
import { CartBar } from '../cart/CartBar'
import { ProductCard } from './ProductCard'
import { useLanguage } from '../../lib/language'

const grid = 'mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4'

export function Catalogue({ temple }: { temple: Temple }) {
  const { ml, t } = useLanguage()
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
            {ml ? (
              <>
                <span className="text-lotus">{temple.placeMl}</span> പ്രസാദങ്ങൾ
              </>
            ) : (
              <>
                Prasadam at <span className="text-lotus">{temple.place}</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-soft">
            {t(temple.name)}, {t(temple.district)}
          </p>
        </div>
        <div className="w-full sm:w-80">
          <label htmlFor="item-search" className="mb-1.5 block font-semibold">
            {t('Search prasadam')}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              size={22}
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-soft"
            />
            <input
              id="item-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
              placeholder={t('English or മലയാളം')}
              className="field rounded-full pl-12"
            />
          </div>
        </div>
      </div>

      <p role="status" className="sr-only">
        {itemsQuery.isFetching
          ? t('Loading prasadam')
          : itemsQuery.isSuccess &&
            (ml
              ? `${temple.placeMl}: ${matches.length} പ്രസാദങ്ങൾ`
              : `${matches.length} prasadam shown for ${temple.place}`)}
      </p>

      {itemsQuery.isPending ? (
        <LoadingCards />
      ) : itemsQuery.isError ? (
        <div className="mt-8">
          <ErrorNotice message={itemsQuery.error.message} onRetry={() => itemsQuery.refetch()} />
        </div>
      ) : available.length === 0 ? (
        <div className="mt-8">
          <EmptyNotice title={t('No prasadam is available here right now')}>
            {t('Please choose another temple.')}
          </EmptyNotice>
        </div>
      ) : matches.length === 0 ? (
        <div className="mt-8">
          <EmptyNotice title={ml ? `“${search.trim()}” കണ്ടെത്തിയില്ല` : `Nothing matches “${search.trim()}”`}>
            <button type="button" className="btn btn-outline mt-3" onClick={() => setSearch('')}>
              {t('Show all prasadam')}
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
        <div key={index} className="overflow-hidden rounded-2xl border border-rule">
          <div className="aspect-5/4 bg-stone" />
          <div className="h-56 space-y-4 p-5">
            <div className="h-5 w-3/4 rounded-lg bg-stone" />
            <div className="h-5 w-1/2 rounded-lg bg-stone" />
          </div>
        </div>
      ))}
    </div>
  )
}
