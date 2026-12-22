import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Temple } from '../../api/types'
import { templePhotos } from './templePhotos'

interface Props {
  temples: Temple[]
  selectedId: string
  onSelect: (templeId: string) => void
}

/** Five cards in a row, or a strip that scrolls sideways on smaller screens. */
const row =
  'mt-7 grid gap-4 max-lg:-mx-5 max-lg:snap-x max-lg:scroll-px-5 max-lg:auto-cols-[44%] max-lg:grid-flow-col max-lg:overflow-x-auto max-lg:px-5 max-lg:pt-1 max-lg:pb-4 sm:max-lg:-mx-10 sm:max-lg:scroll-px-10 sm:max-lg:auto-cols-[29%] sm:max-lg:px-10 lg:grid-cols-5 lg:gap-5'

const heading = 'text-3xl font-bold tracking-[-0.03em] sm:text-[2.75rem] sm:leading-tight'

export function TemplePicker({ temples, selectedId, onSelect }: Props) {
  const strip = useRef<HTMLDivElement>(null)

  // A remembered temple may sit at the far end of the strip.
  useEffect(() => {
    const card = strip.current?.querySelector<HTMLElement>('label:has(:checked)')
    if (strip.current && card) strip.current.scrollLeft = card.offsetLeft - 20
  }, [])

  return (
    <fieldset className="min-w-0">
      <legend className={heading}>Choose your temple</legend>
      <p className="mt-2 text-soft">
        Each temple has its own prasadam. Pick one of the five to see what it offers.
      </p>
      <div ref={strip} className={`relative ${row}`}>
        {temples.map((temple) => {
          const photo = templePhotos[temple.id]
          return (
            <label
              key={temple.id}
              className="group relative flex cursor-pointer snap-start flex-col overflow-hidden rounded-3xl bg-blush transition-[background-color,box-shadow] duration-300 hover:shadow-lift has-checked:bg-lotus has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name="temple"
                value={temple.id}
                checked={temple.id === selectedId}
                onChange={() => onSelect(temple.id)}
                aria-label={`${temple.name}, ${temple.district}`}
                className="absolute inset-0 z-10 size-full cursor-pointer appearance-none outline-none"
              />
              <span className="m-1.5 block aspect-4/5 overflow-hidden rounded-[1.125rem] bg-petal">
                {photo && (
                  <img
                    src={photo.src}
                    alt=""
                    style={{ objectPosition: photo.focus }}
                    className="size-full object-cover saturate-[.85] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </span>
              <span className="flex flex-1 flex-col px-4 pt-2 pb-4">
                <span className="text-lg leading-tight font-bold tracking-tight sm:text-xl">{temple.place}</span>
                <span lang="ml" className="text-soft group-has-checked:text-white">
                  {temple.placeMl}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-2 text-base font-semibold text-lotus-deep group-has-checked:text-white"
                >
                  <span className="flex size-6 items-center justify-center rounded-full border-2 border-rose bg-white group-has-checked:border-white group-has-checked:text-lotus">
                    <Check size={16} strokeWidth={3} className="hidden group-has-checked:block" />
                  </span>
                  <span className="group-has-checked:hidden">Select</span>
                  <span className="hidden group-has-checked:inline">Selected</span>
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function LoadingTemples() {
  return (
    <div>
      <p role="status" className={heading}>
        Loading temples…
      </p>
      <div aria-hidden="true" className={`${row} animate-pulse max-lg:overflow-hidden`}>
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="rounded-3xl bg-blush p-1.5">
            <div className="aspect-4/5 rounded-[1.125rem] bg-petal/60" />
            <div className="h-28" />
          </div>
        ))}
      </div>
    </div>
  )
}
