import { ArrowUp, CircleHelp, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { readStorage, writeStorage } from '../../lib/storage'
import { PackShot } from './PackShot'

const STORAGE_KEY = 'prasadam.guideHidden'

const steps = [
  { title: 'Choose your temple', detail: 'Tap the picture of the temple you will visit.' },
  { title: 'Select your prasadam', detail: 'Look at the price and how many are available.' },
  { title: 'Add items to your cart', detail: 'Tap “Add to cart”. Use + and − to change how many.' },
  {
    title: 'Enter collection details and place your order',
    detail: 'Give a name and mobile number, choose a counter and date, and keep the order number.',
  },
]

export function OrderGuide() {
  const { hash, key } = useLocation()
  const [open, setOpen] = useState(() => readStorage(STORAGE_KEY) !== 'true')
  const [openedFor, setOpenedFor] = useState('')

  // Following a "How to order" link always shows the guide, even if it was hidden.
  if (hash === '#how-to-order' && openedFor !== key) {
    setOpenedFor(key)
    setOpen(true)
  }

  function toggle() {
    setOpen(!open)
    writeStorage(STORAGE_KEY, String(open))
  }

  return (
    <section
      id="how-to-order"
      tabIndex={-1}
      aria-label="How to order"
      className={`relative scroll-mt-20 rounded-[2rem] outline-none ${open ? 'on-plum bg-plum text-white' : 'bg-blush'}`}
    >
      <div
        className={
          open
            ? 'flex justify-end p-3 lg:absolute lg:top-0 lg:right-0'
            : 'flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-8'
        }
      >
        {!open && <p className="text-xl font-bold tracking-tight">Need help with your order?</p>}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="order-guide"
          onClick={toggle}
          className={`btn px-4 ${open ? 'text-base text-petal hover:bg-white/10' : 'btn-outline'}`}
        >
          {open ? <X aria-hidden="true" size={20} /> : <CircleHelp aria-hidden="true" size={20} />}
          {open ? 'Hide how to order' : 'How to order'}
        </button>
      </div>
      <div
        id="order-guide"
        hidden={!open}
        className="grid gap-x-12 gap-y-8 px-6 pb-8 sm:px-10 lg:grid-cols-[1fr_1.15fr] lg:px-14 lg:pt-16 lg:pb-14 [&[hidden]]:hidden"
      >
        <div className="flex flex-col">
          <h2 className="max-w-[12ch] text-3xl sm:text-[2.75rem]">
            First time ordering? <span className="text-rose">Four small steps</span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg text-petal">
            Take your time. You can change your cart at any point before you place the order.
          </p>
          <Link to="/#temples" className="btn mt-6 self-start bg-white text-ink hover:bg-petal">
            Start with your temple
            <ArrowUp aria-hidden="true" size={20} />
          </Link>
          <div aria-hidden="true" className="relative mt-auto hidden h-52 lg:block">
            <div className="absolute -bottom-14 -left-14 h-60 w-[30rem] rounded-tr-[100%] rounded-bl-[2rem] bg-lotus/45" />
            <div className="absolute -bottom-14 -left-14 h-40 w-[22rem] rounded-tr-[100%] rounded-bl-[2rem] bg-lotus" />
            <PackShot
              item={{ name: 'Panchamritham', nameMl: 'പഞ്ചാമൃതം', unit: 'Jar' }}
              className="absolute -bottom-10 left-[10.500rem] w-44"
            />
            <PackShot
              item={{ name: 'Palpayasam', nameMl: 'പാൽപ്പായസം', unit: 'Container' }}
              className="absolute -bottom-12 left-0 w-52"
            />
          </div>
        </div>
        <ol className="divide-y divide-white/15 lg:pt-6">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-marigold text-xl font-bold text-ink"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl tracking-tight">{step.title}</h3>
                <p className="mt-1 text-petal">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
