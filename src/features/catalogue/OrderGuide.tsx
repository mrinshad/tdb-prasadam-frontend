import { ClipboardCheck, ShoppingBasket } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { TempleRoof } from '../../components/TempleRoof'
import { readStorage, writeStorage } from '../../lib/storage'
import { ItemPicture } from './ItemPicture'

const STORAGE_KEY = 'prasadam.guideHidden'

const steps = [
  { text: 'Choose your temple', icon: <TempleRoof className="w-14 text-kumkum" /> },
  { text: 'Select your prasadam', icon: <ItemPicture name="Aravana" className="size-22 rounded-full" /> },
  { text: 'Add prasadam to your cart', icon: <ShoppingBasket className="size-11 text-kumkum" strokeWidth={1.5} /> },
  {
    text: 'Enter collection details and place your order',
    icon: <ClipboardCheck className="size-11 text-kumkum" strokeWidth={1.5} />,
  },
]

export function OrderGuide() {
  const { hash, key } = useLocation()
  const navigate = useNavigate()
  const section = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(() => readStorage(STORAGE_KEY) !== 'true')

  // The header link brings the guide back, even after it was hidden.
  useEffect(() => {
    if (hash !== '#how-to-order') return
    setOpen(true)
    writeStorage(STORAGE_KEY, 'false')
    section.current?.focus()
  }, [hash, key])

  function toggle() {
    setOpen(!open)
    writeStorage(STORAGE_KEY, String(open))
    // Otherwise a refresh would open the guide again.
    if (open && hash) navigate({ hash: '' }, { replace: true })
  }

  return (
    <section
      ref={section}
      id="how-to-order"
      tabIndex={-1}
      aria-labelledby="guide-heading"
      className="bg-sandal outline-none"
    >
      <div className={`wrap ${open ? 'py-8 sm:py-10' : 'py-2'}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <h2 id="guide-heading" className={open ? 'text-2xl sm:text-3xl' : 'sr-only'}>
            Four steps to your prasadam
          </h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="order-guide"
            onClick={toggle}
            className="min-h-12 font-semibold text-kumkum underline underline-offset-4"
          >
            {open ? 'Hide how to order' : 'How to order'}
          </button>
        </div>
        <ol id="order-guide" hidden={!open} className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 [&[hidden]]:hidden">
          {steps.map((step, index) => (
            <li key={step.text} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <span
                aria-hidden="true"
                className="flex size-22 shrink-0 items-center justify-center rounded-full bg-jasmine"
              >
                {step.icon}
              </span>
              <span className="max-w-[20ch] leading-snug">
                <strong className="font-display text-xl text-kumkum">{index + 1}.</strong> {step.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
