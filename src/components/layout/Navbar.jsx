import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Footprints,
  Heart,
  Menu,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import useCart from '../../hooks/useCart'
import useWishlist from '../../hooks/useWishlist'
import useAuth from '../../hooks/useAuth'
import { ROUTES } from '../../routes/routePaths'

const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Products', to: ROUTES.PRODUCTS },
  { label: 'Contact', to: ROUTES.CONTACT },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { totalItems: cartCount } = useCart()
  const { totalItems: wishlistCount } = useWishlist()
  const { isAuthenticated, user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? 'bg-royal-blue/95 backdrop-blur-md shadow-lg shadow-royal-blue/15'
        : 'bg-royal-blue'
        }`}
    >
      {/* Top Announcement Bar */}
      <div className="border-b border-white/10 bg-royal-blue-dark px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white/85 sm:text-xs">
        Free express shipping on orders over{' '}
        <span className="font-semibold text-golden">$99</span> — Use code{' '}
        <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold text-golden">
          STEP20
        </span>{' '}
        for 20% off your first pair
      </div>

      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to={ROUTES.HOME}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Footwear World Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-golden text-royal-blue shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Footprints className="h-5 w-5" strokeWidth={2.2} />
          </span>
          {/* <img src="logo.jpg" alt="logo" className='h-12 w-12 rounded-xl' /> */}
          {<div className="leading-none">
            <span className="block font-display text-lg font-bold tracking-wider text-white sm:text-xl">
              FOOTWEAR
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-golden">
              World
            </span>
          </div>}
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === ROUTES.HOME}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors duration-200 ${isActive
                  ? 'text-golden'
                  : 'text-white/85 hover:text-golden'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-golden"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to={ROUTES.WISHLIST}
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-golden"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <motion.span
                key={wishlistCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-golden px-1 text-[10px] font-bold text-royal-blue"
              >
                {wishlistCount}
              </motion.span>
            )}
          </Link>

          <Link
            to={ROUTES.CART}
            aria-label="Shopping Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-golden"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-golden px-1 text-[10px] font-bold text-royal-blue"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>

          <Link
            to={isAuthenticated ? ROUTES.USER_PROFILE : ROUTES.LOGIN}
            className="hidden items-center gap-2 rounded-full bg-golden px-4 py-2 text-sm font-semibold text-royal-blue shadow-sm transition-all duration-200 hover:bg-golden-light hover:shadow-md sm:inline-flex"
          >
            <User className="h-4 w-4" />
            <span>{isAuthenticated ? user?.name || 'Profile' : 'Login'}</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/10 bg-royal-blue-dark md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === ROUTES.HOME}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                      ? 'bg-white/10 text-golden'
                      : 'text-white/85 hover:bg-white/5 hover:text-golden'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to={isAuthenticated ? ROUTES.USER_PROFILE : ROUTES.LOGIN}
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-golden px-4 py-2.5 text-sm font-semibold text-royal-blue transition-colors hover:bg-golden-light"
              >
                <User className="h-4 w-4" />
                <span>{isAuthenticated ? user?.name || 'Profile' : 'Login'}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
