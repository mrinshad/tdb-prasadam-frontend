import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useCart } from '../features/cart/CartContext'
import { Brand } from './LotusMark'
import { useLanguage } from '../lib/language'

const navLink =
  'flex min-h-12 items-center rounded-full px-4 font-medium transition-colors hover:text-lotus max-lg:text-lg'

function SiteHeader() {
  const { ml, t, toggleLanguage } = useLanguage()
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  return (
    <header
      className="column relative z-20 flex h-20 items-center gap-2 max-sm:gap-1 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        close()
        menuButton.current?.focus()
      }}
    >
      <button
        ref={menuButton}
        type="button"
        aria-label={t(open ? 'Close menu' : 'Open menu')}
        aria-expanded={open}
        aria-controls="site-menu"
        className="-ml-2 flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-stone lg:hidden"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <Link to="/" onClick={close} className="mr-auto rounded-lg">
        <Brand />
      </Link>
      <nav
        id="site-menu"
        aria-label={t('Main')}
        className={`max-lg:absolute max-lg:inset-x-4 max-lg:top-18 max-lg:rounded-2xl max-lg:bg-white max-lg:p-2 max-lg:shadow-lift lg:flex lg:items-center lg:gap-1 ${open ? '' : 'max-lg:hidden'}`}
      >
        <Link to="/#temples" onClick={close} className={navLink}>
          {t('Order prasadam')}
        </Link>
        <Link to="/#how-to-order" onClick={close} className={navLink}>
          {t('How to order')}
        </Link>
        <NavLink to="/orders" onClick={close} className={`${navLink} aria-[current=page]:text-lotus`}>
          {t('Counter staff')}
        </NavLink>
      </nav>
      <div className="flex shrink-0 items-center sm:gap-1 lg:-mr-2 lg:gap-3 lg:justify-self-end">
        <button
          type="button"
          lang={ml ? 'en' : 'ml'}
          onClick={toggleLanguage}
          className="btn btn-outline min-h-11 px-4 text-[0.9375rem] max-sm:border-0 max-sm:bg-transparent max-sm:px-0.5 max-sm:text-sm"
        >
          {ml ? 'English' : 'മലയാളം'}
        </button>
        <Link
          to="/checkout"
          aria-label={count > 0 ? `${t('My cart')} (${count})` : t('My cart')}
          onClick={close}
          className="relative flex size-12 shrink-0 items-center justify-center rounded-full transition-colors hover:text-lotus"
        >
          <ShoppingBag aria-hidden="true" />
          {count > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-0 -right-0.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-lotus px-1.5 text-sm font-bold text-white"
            >
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}

function SiteFooter() {
  const { t } = useLanguage()
  const link = 'inline-flex min-h-12 items-center font-medium underline-offset-4 hover:text-lotus hover:underline'
  return (
    <footer className="column mt-16 flex flex-col gap-x-12 gap-y-5 border-t border-rule py-10 lg:flex-row lg:items-start lg:justify-between lg:py-12">
      <div className="max-w-[56ch]">
        <Brand />
        <p className="mt-4 text-base text-soft">
          {t(
            'This is a demonstration with sample offerings, prices, stock and pictures. It is not an official Travancore Devaswom Board website, and no payment is taken here.',
          )}
        </p>
      </div>
      <nav aria-label={t('Footer')} className="flex flex-wrap gap-x-8">
        <Link to="/#temples" className={link}>
          {t('Order prasadam')}
        </Link>
        <Link to="/#how-to-order" className={link}>
          {t('How to order')}
        </Link>
        <Link to="/orders" className={link}>
          {t('Counter staff')}
        </Link>
      </nav>
    </footer>
  )
}

export function Layout() {
  const { t } = useLanguage()
  const { pathname, hash, key } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // Links with a hash go to that section. Any other new page starts at the top,
  // with focus moved past the header.
  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) {
      section.scrollIntoView()
      section.focus({ preventScroll: true })
    } else if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname, hash, key])

  return (
    <div className="mx-auto flex min-h-dvh max-w-[84rem] flex-col overflow-clip bg-sheet sm:my-6 sm:min-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)] sm:rounded-3xl">
      <a
        href="#main"
        className="btn btn-primary sr-only z-30 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t('Skip to main content')}
      </a>
      <SiteHeader />
      <main ref={main} id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
