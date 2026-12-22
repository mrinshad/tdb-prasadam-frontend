import { ArrowUp, CircleHelp, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import laddu from '../../assets/prasadam/laddu.webp'
import { readStorage, writeStorage } from '../../lib/storage'
import { useLanguage } from '../../lib/language'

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
  const { t } = useLanguage()
  const { hash, key } = useLocation()
  const navigate = useNavigate()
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
    // Otherwise a refresh would open the guide again.
    if (open && hash) navigate({ hash: '' }, { replace: true })
  }

  return (
    <section
      id="how-to-order"
      tabIndex={-1}
      aria-label={t('How to order')}
      className={`relative scroll-mt-8 overflow-clip rounded-3xl outline-none ${open ? 'on-plum bg-plum text-white' : 'bg-stone'}`}
    >
      <div
        className={
          open
            ? 'flex justify-end p-3 lg:absolute lg:top-0 lg:right-0'
            : 'flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-8'
        }
      >
        {!open && <p className="text-xl font-bold tracking-tight">{t('Need help with your order?')}</p>}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="order-guide"
          onClick={toggle}
          className={`btn px-4 ${open ? 'text-base text-white/80 hover:bg-white/10' : 'btn-outline'}`}
        >
          {open ? <X aria-hidden="true" size={20} /> : <CircleHelp aria-hidden="true" size={20} />}
          {t(open ? 'Hide how to order' : 'How to order')}
        </button>
      </div>
      <div
        id="order-guide"
        hidden={!open}
        className="grid gap-x-12 gap-y-8 px-6 pb-8 sm:px-10 lg:grid-cols-[1fr_1.15fr] lg:px-14 lg:pt-16 lg:pb-14 [&[hidden]]:hidden"
      >
        <div className="flex flex-col">
          <h2 className="text-3xl sm:text-[2.75rem]">
            {t('First time ordering?')} <span className="block text-marigold">{t('Four small steps')}</span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg text-white/75">
            {t('Take your time. You can change your cart at any point before you place the order.')}
          </p>
          <Link to="/#temples" className="btn mt-6 self-start bg-white text-ink hover:bg-stone">
            {t('Start with your temple')}
            <ArrowUp aria-hidden="true" size={20} />
          </Link>
          <img
            src={laddu}
            alt=""
            width={640}
            height={512}
            loading="lazy"
            className="mt-2 -mb-20 hidden w-[25rem] max-w-none lg:-ml-10 lg:block"
          />
        </div>
        <ol className="divide-y divide-white/15 lg:self-center lg:pt-6">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
              <span
                aria-hidden="true"
                className="w-8 shrink-0 text-4xl leading-none font-bold tracking-tight text-marigold"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl tracking-tight">{t(step.title)}</h3>
                <p className="mt-1 text-white/75">{t(step.detail)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
