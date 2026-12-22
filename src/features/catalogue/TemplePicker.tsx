import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Temple } from '../../api/types'
import { templePhotos } from './templePhotos'
import { useLanguage } from '../../lib/language'

interface Props {
  temples: Temple[]
  selectedId: string
  onSelect: (templeId: string) => void
}

/** Five cards in a row, or a strip that scrolls sideways on smaller screens. */
const row =
  'mt-7 grid gap-3 max-lg:-mx-4 max-lg:snap-x max-lg:scroll-px-4 max-lg:auto-cols-[44%] max-lg:grid-flow-col max-lg:overflow-x-auto max-lg:px-4 max-lg:pt-1 max-lg:pb-4 sm:max-lg:-mx-10 sm:max-lg:scroll-px-10 sm:max-lg:auto-cols-[29%] sm:max-lg:px-10 lg:grid-cols-5 lg:gap-4'

const heading = 'text-3xl font-bold tracking-[-0.03em] sm:text-[2.75rem] sm:leading-tight'

export function TemplePicker({ temples, selectedId, onSelect }: Props) {
  const { ml, t } = useLanguage()
  const strip = useRef<HTMLDivElement>(null)

  // A remembered temple may sit at the far end of the strip.
  useEffect(() => {
    const card = strip.current?.querySelector<HTMLElement>('label:has(:checked)')
    if (strip.current && card) strip.current.scrollLeft = card.offsetLeft - 16
  }, [])

  return (
    <fieldset className="min-w-0">
      <legend className={heading}>{t('Choose your temple')}</legend>
      <p className="mt-2 text-soft">
        {t('Each temple has its own prasadam. Pick one of the five to see what it offers.')}
      </p>
      <div ref={strip} className={`relative ${row} ${ml ? 'max-sm:auto-cols-[58%] sm:max-lg:auto-cols-[38%]' : ''}`}>
        {temples.map((temple) => {
          const photo = templePhotos[temple.id]
          return (
            <label
              key={temple.id}
              className="group relative flex cursor-pointer snap-start flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-stone transition-[background-color,border-color,box-shadow] duration-200 hover:shadow-lift has-checked:border-lotus has-checked:bg-petal has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name="temple"
                value={temple.id}
                checked={temple.id === selectedId}
                onChange={() => onSelect(temple.id)}
                aria-label={`${t(temple.name)}, ${t(temple.district)}`}
                className="absolute inset-0 z-10 size-full cursor-pointer appearance-none outline-none"
              />
              <span className="block aspect-square overflow-hidden bg-rule">
                {photo && (
                  <img
                    src={photo.src}
                    alt=""
                    style={{ objectPosition: photo.focus }}
                    className="size-full object-cover saturate-[.8]"
                  />
                )}
              </span>
              <span className="flex flex-1 flex-col p-3.5 sm:p-4">
                <span className="text-lg leading-tight font-bold tracking-tight">{ml ? temple.placeMl : temple.place}</span>
                <span lang={ml ? 'en' : 'ml'} className="text-soft">
                  {ml ? temple.place : temple.placeMl}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2.5 flex flex-wrap items-center gap-2 text-soft ${ml ? 'text-sm' : 'text-base'} group-has-checked:font-semibold group-has-checked:text-lotus`}
                >
                  <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#8b8086] bg-white group-has-checked:border-lotus group-has-checked:bg-lotus group-has-checked:text-white">
                    <Check size={14} strokeWidth={3} className="hidden group-has-checked:block" />
                  </span>
                  <span className="group-has-checked:hidden">{t('Select')}</span>
                  <span className="hidden group-has-checked:inline">{t('Selected')}</span>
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
  const { t } = useLanguage()
  return (
    <div>
      <p role="status" className={heading}>
        {t('Loading temples…')}
      </p>
      <div aria-hidden="true" className={`${row} animate-pulse max-lg:overflow-hidden`}>
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl bg-stone">
            <div className="aspect-square bg-rule" />
            <div className="h-27" />
          </div>
        ))}
      </div>
    </div>
  )
}
