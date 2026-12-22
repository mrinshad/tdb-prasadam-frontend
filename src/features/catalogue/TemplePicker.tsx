import type { Temple } from '../../api/types'

interface Props {
  temples: Temple[]
  selectedId: string
  onSelect: (templeId: string) => void
}

export function TemplePicker({ temples, selectedId, onSelect }: Props) {
  return (
    <fieldset>
      <legend className="mb-3 text-2xl font-bold [font-stretch:112%]">Choose your temple</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {temples.map((temple) => (
          <label
            key={temple.id}
            className="flex min-h-16 cursor-pointer items-start gap-2 rounded-sm border-[1.5px] border-rule bg-white px-3 py-2.5 hover:border-leaf has-checked:border-leaf has-checked:bg-leaf has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brass"
          >
            <input
              type="radio"
              name="temple"
              value={temple.id}
              checked={temple.id === selectedId}
              onChange={() => onSelect(temple.id)}
              aria-label={`${temple.name}, ${temple.district}`}
              className="mt-1 size-5 shrink-0 accent-brass-light outline-none"
            />
            <span className="min-w-0">
              <span className="block leading-tight font-semibold">{temple.place}</span>
              <span lang="ml" className="block text-base leading-snug">
                {temple.placeMl}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
