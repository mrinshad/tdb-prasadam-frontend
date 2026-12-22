import { ShoppingBasket } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useCart } from '../features/cart/CartContext'
import { TempleRoof } from './TempleRoof'

const navLink =
  'flex min-h-12 items-center font-semibold whitespace-nowrap decoration-lamp decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline'

export function Layout() {
  const { count } = useCart()
  const { pathname, hash } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // Start each new page at the top, with focus moved past the header.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="btn btn-primary sr-only z-20 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to main content
      </a>
      <header>
        <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-3 pt-3 pb-1 sm:gap-x-8 lg:pb-3 lg:grid-cols-[1fr_auto_auto]">
          <Link to="/" className="flex w-fit items-center gap-2 text-kumkum sm:gap-3">
            <TempleRoof className="h-9 w-auto sm:h-11" />
            <span className="font-display text-xl leading-none font-semibold whitespace-nowrap sm:text-2xl">TDB Prasadam</span>
          </Link>
          <nav
            aria-label="Main"
            className="flex gap-x-2 max-lg:order-last max-lg:col-span-2 max-lg:justify-between max-lg:text-base sm:gap-x-8 sm:max-lg:justify-start"
          >
            <NavLink to="/" end className={navLink}>
              Order prasadam
            </NavLink>
            <Link to="/#how-to-order" className={navLink}>
              How to order
            </Link>
            <NavLink to="/orders" className={`${navLink} text-soft`}>
              Counter staff
            </NavLink>
          </nav>
          <NavLink to="/checkout" className="btn btn-secondary aria-[current=page]:bg-sandal whitespace-nowrap max-sm:px-3.5">
            <ShoppingBasket aria-hidden="true" className="size-5.5 max-sm:hidden" />
            My cart{count > 0 && ` (${count})`}
          </NavLink>
        </div>
      </header>
      <main ref={main} id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <footer className="on-dark mt-16 bg-dusk text-white">
        <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:gap-12">
          <TempleRoof className="h-16 w-auto shrink-0 self-start text-lamp sm:self-center" />
          <p className="max-w-prose text-base text-sandal-deep">
            This is a demonstration with sample offerings, prices and stock. It is not an official
            Travancore Devaswom Board website, and no payment is taken here.
          </p>
        </div>
      </footer>
    </div>
  )
}
