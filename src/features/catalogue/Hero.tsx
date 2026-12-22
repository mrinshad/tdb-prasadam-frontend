import { heroImage } from '../../assets/images'

/** On phones the scene sits below the text; its sky fades into the background colour. */
export function Hero() {
  return (
    <div className="on-dark relative isolate flex min-h-[38rem] overflow-hidden bg-dusk text-white sm:min-h-[36rem]">
      <img
        src={heroImage}
        alt=""
        className="absolute inset-x-0 bottom-0 -z-10 h-[56%] w-full object-cover object-[76%_100%] sm:h-full sm:object-bottom"
      />
      <div className="wrap pt-12 sm:pt-20">
        <h1 className="max-w-[13ch] text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl">
          Order prasadam before you visit
        </h1>
        <p className="mt-4 max-w-[32ch] text-xl text-sandal">
          Choose a temple, pick your prasadam, and collect it at the counter.
        </p>
        <a href="#temples" className="btn btn-lamp mt-7 min-h-14 px-7 text-xl">
          Choose your temple
        </a>
      </div>
    </div>
  )
}
