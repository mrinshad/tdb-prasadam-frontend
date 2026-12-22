import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useCart } from '../features/cart/CartContext'
import { TempleRoof } from './TempleRoof'

const navLink =
  'flex min-h-12 items-center border-b-4 border-transparent pt-1 font-semibold hover:border-brass-light/50 aria-[current=page]:border-brass-light'

export function Layout() {
  const { count } = useCart()
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // Start each new page at the top, with focus moved past the header.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="btn btn-primary sr-only z-10 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:outline-brass-light"
      >
        Skip to main content
      </a>
      <header className="on-leaf bg-leaf text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 pt-3 pb-2 sm:px-6">
          <Link to="/" className="flex items-center gap-3 py-1">
            <TempleRoof className="h-11 w-auto text-brass-light" />
            <span className="text-2xl leading-tight font-bold [font-stretch:115%]">TDB Prasadam</span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-2.5 max-sm:text-base sm:gap-x-6">
            <NavLink to="/" end className={navLink}>
              Order prasadam
            </NavLink>
            <NavLink to="/checkout" className={navLink}>
              My cart{count > 0 && ` (${count})`}
            </NavLink>
            <span aria-hidden="true" className="my-3 border-l border-white/40" />
            <NavLink to="/orders" className={navLink}>
              Counter staff
            </NavLink>
          </nav>
        </div>
        <div className="kasavu" />
      </header>
      <main ref={main} id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 outline-none sm:px-6 sm:py-8">
        <Outlet />
      </main>
      <footer className="border-t border-rule bg-sand">
        <p className="mx-auto max-w-6xl px-4 py-5 text-base text-soft sm:px-6">
          This is a demonstration with sample offerings, prices and stock. It is not an official
          Travancore Devaswom Board website, and no payment is taken here.
        </p>
      </footer>
    </div>
  )
}
