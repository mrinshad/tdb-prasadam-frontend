import { CircleHelp, ClipboardCheck, ShoppingBasket, X } from 'lucide-react'
import { useState } from 'react'
import { TempleRoof } from '../../components/TempleRoof'
import { readStorage, writeStorage } from '../../lib/storage'
import { ItemPicture } from './ItemPicture'

const STORAGE_KEY = 'prasadam.guideHidden'

const steps = [
  { text: 'Choose your temple', icon: <TempleRoof className="h-9 w-12 text-leaf" /> },
  { text: 'Select your prasadam', icon: <ItemPicture name="Aravana" className="size-12" /> },
  { text: 'Add prasadam to your cart', icon: <ShoppingBasket className="size-9 text-leaf" strokeWidth={1.75} /> },
  {
    text: 'Enter collection details and place your order',
    icon: <ClipboardCheck className="size-9 text-leaf" strokeWidth={1.75} />,
  },
]

export function OrderGuide() {
  const [open, setOpen] = useState(() => readStorage(STORAGE_KEY) !== 'true')

  function toggle() {
    setOpen(!open)
    writeStorage(STORAGE_KEY, String(open))
  }

  return (
    <section aria-label="How to order" className="mb-8">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="order-guide"
        onClick={toggle}
        className="-ml-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 font-semibold text-leaf underline decoration-brass decoration-2 underline-offset-4 hover:bg-leaf-tint"
      >
        {open ? <X aria-hidden="true" /> : <CircleHelp aria-hidden="true" />}
        {open ? 'Hide how to order' : 'How to order'}
      </button>
      <ol
        id="order-guide"
        hidden={!open}
        className="mt-2 grid border-y border-rule bg-sand sm:grid-cols-2 lg:grid-cols-4 [&[hidden]]:hidden"
      >
        {steps.map((step, index) => (
          <li key={step.text} className="flex items-center gap-3 px-4 py-2.5 sm:py-4">
            <span className="flex w-12 shrink-0 justify-center" aria-hidden="true">
              {step.icon}
            </span>
            <span className="leading-snug">
              <strong>{index + 1}.</strong> {step.text}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
