import { ArrowDown, CalendarDays, CircleHelp, Landmark, PackageCheck, Store } from 'lucide-react'
import { Link } from 'react-router'
import uruli from '../../assets/hero/uruli.webp'
import { petal } from '../../components/LotusMark'
import { useLanguage } from '../../lib/language'

const facts = [
  { icon: Landmark, text: 'Five Kerala temples' },
  { icon: PackageCheck, text: 'See what is available' },
  { icon: CalendarDays, text: 'Choose your collection date' },
  { icon: Store, text: 'Collect at the counter' },
]

export function Hero() {
  const { ml, t } = useLanguage()
  return (
    <section className="column relative -mt-20 overflow-clip rounded-b-3xl bg-stone pt-24 pb-9 lg:grid lg:min-h-[43rem] lg:grid-cols-[minmax(0,29rem)_1fr] xl:grid-cols-[minmax(0,34rem)_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-6 lg:pt-20 lg:pb-12">
      <div className="lg:self-center">
        <h1
          className={
            ml
              ? 'text-[2.125rem] sm:text-5xl lg:text-[2.5rem] xl:text-[3.25rem]'
              : 'text-[2.625rem] leading-[1.04] sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]'
          }
        >
          {ml ? (
            <>
              ക്ഷേത്രത്തിൽ <span className="block text-lotus">എത്തും മുമ്പേ</span> പ്രസാദം ബുക്ക് ചെയ്യൂ
            </>
          ) : (
            <>
              Order prasadam <span className="block text-lotus">before you reach</span> the temple
            </>
          )}
        </h1>
        <p className="mt-5 max-w-[28rem] text-lg text-soft">
          {t('Choose a temple, pick your prasadam and a collection date, then collect it at the temple counter.')}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link to="/#temples" className="btn btn-primary min-h-14 px-7 text-lg">
            {t('Choose your temple')}
            <ArrowDown aria-hidden="true" size={20} />
          </Link>
          <Link to="/#how-to-order" className="btn min-h-14 px-4 hover:text-lotus">
            <CircleHelp aria-hidden="true" size={22} />
            {t('How to order')}
          </Link>
        </div>
      </div>
      <HeroPicture />
      <ul className="mt-6 grid grid-cols-2 gap-4 lg:col-start-1 lg:mt-0 lg:grid-cols-4 lg:gap-5">
        {facts.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-3 text-base leading-snug lg:flex-col lg:items-start lg:gap-2.5"
          >
            <Icon aria-hidden="true" size={26} strokeWidth={1.6} className="shrink-0 text-lotus" />
            {t(text)}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** One dish in front of one lotus petal. The dish is a transparent image, so a cutout photograph can replace it. */
function HeroPicture() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-4 w-full max-w-[34rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-end"
    >
      <svg viewBox="0 0 100 120" className="mx-auto w-[62%] translate-x-[7%] fill-lotus lg:w-[66%]">
        <path d={petal} />
      </svg>
      <img
        src={uruli}
        alt=""
        width={1400}
        height={927}
        className="relative -mt-[46%] w-full max-w-none animate-rise lg:-ml-[3%] lg:w-[108%]"
      />
    </div>
  )
}
