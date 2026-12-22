import { Link } from 'react-router-dom'
import { Footprints, Mail, MapPin, Phone } from 'lucide-react'
import { ROUTES } from '../../routes/routePaths'

const QUICK_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'All Products', to: ROUTES.PRODUCTS },
  { label: 'Contact Us', to: ROUTES.CONTACT },
  { label: 'Login / Register', to: ROUTES.LOGIN },
]

const CATEGORIES = [
  { label: "Men's Footwear", to: `${ROUTES.PRODUCTS}?category=mens` },
  { label: "Women's Footwear", to: `${ROUTES.PRODUCTS}?category=womens` },
  { label: 'Kids Footwear', to: `${ROUTES.PRODUCTS}?category=kids` },
  { label: 'Sandals & Slides', to: `${ROUTES.PRODUCTS}?category=sandals` },
]

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

function YoutubeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com' },
  { label: 'Facebook', icon: FacebookIcon, href: 'https://facebook.com' },
  { label: 'Twitter', icon: TwitterIcon, href: 'https://twitter.com' },
  { label: 'YouTube', icon: YoutubeIcon, href: 'https://youtube.com' },
]

export default function Footer() {
  return (
    <footer className="bg-royal-blue text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand About */}
          <div>
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-golden text-royal-blue">
                <Footprints className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div className="leading-none">
                <span className="block font-display text-lg font-bold tracking-wider text-white">
                  FOOTWEAR
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-golden">
                  World
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Crafting timeless comfort and elevated everyday style. From tailored
              leather oxfords to modern sneakers and artisanal sandals, discover
              footwear designed to move with you.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-200 hover:border-golden hover:bg-golden hover:text-royal-blue"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 transition-colors hover:text-golden"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category.label}>
                  <Link
                    to={category.to}
                    className="text-sm text-white/75 transition-colors hover:text-golden"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-golden" />
                <span>420 Regent Avenue, Fashion District, New York, NY 10018</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-golden" />
                <a
                  href="tel:+12125550194"
                  className="transition-colors hover:text-golden"
                >
                  +1 (212) 555-0194
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-golden" />
                <a
                  href="mailto:support@footwearworld.com"
                  className="transition-colors hover:text-golden"
                >
                  support@footwearworld.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} FOOTWEAR WORLD. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to={ROUTES.ABOUT} className="transition-colors hover:text-golden">
              Privacy Policy
            </Link>
            <Link to={ROUTES.CONTACT} className="transition-colors hover:text-golden">
              Terms of Service
            </Link>
            <Link
              to={ROUTES.ADMIN_LOGIN}
              className="transition-colors hover:text-golden"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
