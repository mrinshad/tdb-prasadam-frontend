import { ArrowDown, CalendarDays, CircleHelp, Landmark, PackageCheck, Store } from 'lucide-react'
import { Link } from 'react-router'
import templeCutout from '../../assets/hero/temple-cutout.webp'
import { PackShot } from './PackShot'

const facts = [
  { icon: Landmark, text: 'Five Kerala temples' },
  { icon: PackageCheck, text: 'See what is available' },
  { icon: CalendarDays, text: 'Choose your collection date' },
  { icon: Store, text: 'Collect at the counter' },
]

export function Hero() {
  return (
    <section className="relative -mt-20 overflow-clip rounded-b-[2rem] bg-blush pt-20 lg:min-h-[44rem]">
      <div className="column relative z-10 flex flex-col pt-6 lg:min-h-[39rem] lg:justify-between lg:pt-16 lg:pb-12">
        <div className="lg:max-w-[33rem]">
          <h1 className="text-[2.625rem] leading-[1.04] sm:text-6xl xl:text-[4.25rem]">
            Order prasadam <span className="text-lotus">before you reach</span> the temple
          </h1>
          <p className="mt-5 max-w-[30rem] text-lg text-soft">
            Choose a temple, pick your prasadam and a collection date, then collect it at the temple counter.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Link to="/#temples" className="btn btn-primary min-h-14 px-7 text-lg">
              Choose your temple
              <ArrowDown aria-hidden="true" size={20} />
            </Link>
            <Link to="/#how-to-order" className="btn min-h-14 px-4 hover:text-lotus">
              <CircleHelp aria-hidden="true" className="text-lotus" />
              How to order
            </Link>
          </div>
        </div>
        <ul className="mt-9 grid max-w-[36rem] grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-4">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-base leading-snug font-medium lg:flex-col lg:items-start">
              <Icon aria-hidden="true" size={28} strokeWidth={1.6} className="shrink-0 text-lotus" />
              {text}
            </li>
          ))}
        </ul>
      </div>
      <HeroPicture />
    </section>
  )
}

/**
 * Temporary artwork. The temple is a transparent cutout, 1600 × 850 with its
 * ground along the bottom edge; replace the file to change the picture.
 */
function HeroPicture() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-8 h-[21rem] sm:h-[28rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[56%]"
    >
      <div className="absolute inset-y-0 right-0 -left-[9%] rounded-tl-[100%] bg-petal/45 max-lg:left-0" />
      <div className="absolute top-[7%] right-0 bottom-0 left-0 overflow-clip rounded-tl-[100%] bg-petal max-lg:left-[5%]">
        <p
          lang="ml"
          className="absolute top-[17%] right-[4%] text-[5.25rem] leading-none font-extrabold text-white sm:text-[8.5rem] lg:top-[20%] lg:text-[min(11vw,10rem)]"
        >
          പ്രസാദം
        </p>
        <img
          src={templeCutout}
          alt=""
          width={1600}
          height={850}
          className="absolute right-0 bottom-0 h-[74%] w-full animate-rise object-cover object-[35%_100%]"
        />
      </div>
      <PackShot
        item={{ name: 'Appam', nameMl: 'അപ്പം', unit: 'Packet' }}
        className="absolute -bottom-1 left-[17%] w-32 sm:w-48 lg:left-[11%] lg:w-52"
      />
      <PackShot
        item={{ name: 'Aravana', nameMl: 'അരവണ', unit: 'Tin' }}
        className="absolute -bottom-3 left-[-3%] w-36 sm:left-[2%] sm:w-52 lg:left-[-6%] lg:w-56"
      />
    </div>
  )
}
