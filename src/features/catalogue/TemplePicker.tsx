import { Check } from 'lucide-react'
import type { Temple } from '../../api/types'
import { templeImages } from '../../assets/images'

interface Props {
  temples: Temple[]
  selectedId: string
  onSelect: (templeId: string) => void
}

export function TemplePicker({ temples, selectedId, onSelect }: Props) {
  return (
    <fieldset id="temples" className="scroll-mt-6">
      <legend className="mb-6 text-3xl sm:text-4xl">Choose your temple</legend>
      {/* Two tiles then three on phones, so all five are visible without sideways scrolling. */}
      <div className="grid grid-cols-6 gap-x-2.5 gap-y-5 sm:gap-x-5 lg:grid-cols-5">
        {temples.map((temple, index) => (
          <label
            key={temple.id}
            className={`group cursor-pointer rounded-xl text-center has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-brass lg:col-span-1 ${index < 2 ? 'col-span-3' : 'col-span-2'}`}
          >
            <input
              type="radio"
              name="temple"
              value={temple.id}
              checked={temple.id === selectedId}
              onChange={() => onSelect(temple.id)}
              aria-label={`${temple.name}, ${temple.district}`}
              className="sr-only"
            />
            {/* The coloured layer behind the picture shows as a thick frame when selected. */}
            <span className="gable block bg-sandal-deep p-[3px] transition-colors group-hover:bg-lamp group-has-checked:bg-kumkum group-has-checked:p-1.5">
              <span className="gable relative block aspect-4/5 bg-dusk">
                {templeImages[temple.id] && (
                  <img src={templeImages[temple.id]} alt="" className="size-full object-cover" />
                )}
              </span>
            </span>
            <span className="block rounded-b-xl px-1 py-2.5 group-has-checked:bg-kumkum group-has-checked:text-white">
              <span className="block font-display text-lg leading-tight font-semibold sm:text-2xl">
                {temple.place}
              </span>
              <span lang="ml" className="block text-base leading-snug sm:text-lg">
                {temple.placeMl}
              </span>
              <span className="mt-1 hidden items-center justify-center gap-1 text-base font-semibold text-lamp group-has-checked:flex">
                <Check aria-hidden="true" className="size-4.5" strokeWidth={3} />
                Selected
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
