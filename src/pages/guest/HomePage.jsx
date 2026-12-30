import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Play,
  Quote,
  RotateCcw,
  ShieldCheck,
  // Sparkles,
  Star,
  Tag,
  Truck,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionHeading from '../../components/common/SectionHeading'
import ProductCard from '../../components/product/ProductCard'
import OfferBar from "../../components/layout/OfferBar";
import {
  BEST_SELLERS,
  CATEGORIES,
  CUSTOMER_REVIEWS,
  FEATURED_PRODUCTS,
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
  WHY_CHOOSE_US,
} from '../../data/homeData'
import { ROUTES } from '../../routes/routePaths'

const BENEFIT_ICONS = {
  ShieldCheck,
  Tag,
  Truck,
  RotateCcw,
}

export default function HomePage() {
  const [copiedCode, setCopiedCode] = useState(null)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [isSliderPaused, setIsSliderPaused] = useState(false)
  const [visibleReviews, setVisibleReviews] = useState(() => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 768) return 2
    return 1
  })

  const totalReviews = CUSTOMER_REVIEWS.length
  const activeDot = trackIndex % totalReviews
  const extendedReviews = [
    ...CUSTOMER_REVIEWS,
    ...CUSTOMER_REVIEWS.slice(0, visibleReviews),
  ]

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) {
        setVisibleReviews(3)
      } else if (window.innerWidth >= 768) {
        setVisibleReviews(2)
      } else {
        setVisibleReviews(1)
      }
    }
    window.addEventListener('resize', updateVisible)
    return () => window.removeEventListener('resize', updateVisible)
  }, [])

  useEffect(() => {
    if (isSliderPaused || totalReviews <= 1) return undefined
    const timer = window.setInterval(() => {
      setIsTransitioning(true)
      setTrackIndex((prev) => (prev >= totalReviews ? 1 : prev + 1))
    }, 3000)
    return () => window.clearInterval(timer)
  }, [isSliderPaused, totalReviews])

  const handleTrackTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (trackIndex >= totalReviews) {
      setIsTransitioning(false)
      setTrackIndex(0)
    }
  }

  const handlePrevReview = () => {
    if (trackIndex === 0) {
      setIsTransitioning(false)
      setTrackIndex(totalReviews)
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsTransitioning(true)
          setTrackIndex(totalReviews - 1)
        })
      })
      return
    }
    setIsTransitioning(true)
    setTrackIndex((prev) => prev - 1)
  }

  const handleNextReview = () => {
    setIsTransitioning(true)
    setTrackIndex((prev) => (prev >= totalReviews ? 1 : prev + 1))
  }

  const handleDotClick = (idx) => {
    setIsTransitioning(true)
    setTrackIndex(idx)
  }

  const handleCopyCode = (code) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => { })
    }
    setCopiedCode(code)
    window.setTimeout(() => setCopiedCode(null), 1800)
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      {/* SECTION 1: Navbar */}
      <OfferBar />
      <Navbar />

      <main className="flex-1">
        {/* SECTION 2: Hero Banner */}
        <section className="relative overflow-hidden bg-royal-blue text-white">
          <img
            src="/images/banners/hero-footwear.jpg"
            alt="Premium handcrafted royal blue and gold sneakers"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
          />
          {/* Rich directional gradient so text stays razor-sharp on all screens */}
          <div className="absolute inset-0 bg-gradient-to-r from-royal-blue-dark/95 via-royal-blue/80 to-royal-blue/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-royal-blue-dark/60 via-transparent to-transparent" />

          <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:min-h-[620px] sm:px-6 lg:min-h-[660px] lg:px-8">
            <div className="max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-golden/40 bg-royal-blue-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-golden backdrop-blur-sm"
              >
                {/* <Sparkles className="h-3.5 w-3.5" /> */}
                <span>New Season Collection</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                Step Into <span className="text-golden">Style</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 text-lg font-medium text-white/90 sm:text-xl"
              >
                Discover Your Perfect Footwear
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base"
              >
                Refined leather oxfords, cloud-cushioned sneakers, and handcrafted
                sandals designed for effortless elegance every single day.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to={ROUTES.PRODUCTS}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-golden px-7 py-3.5 text-sm font-bold text-royal-blue shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-golden-light"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#featured"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-golden hover:bg-white/15 hover:text-golden"
                >
                  Explore Featured
                </a>
              </motion.div>

              {/* Trust Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-6"
              >
                <div>
                  <p className="font-display text-2xl font-bold text-golden">180+</p>
                  <p className="text-xs text-white/70">Curated Styles</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-golden">4.9/5</p>
                  <p className="text-xs text-white/70">Customer Rating</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-golden">30-Day</p>
                  <p className="text-xs text-white/70">Easy Returns</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Categories */}
        <section id="categories" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Shop By Category"
              title="Curated Collections For Everyone"
              subtitle="Find silhouettes crafted for workdays, weekends, and every step in between."
              actionLabel="View All Products"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <Link
                    to={category.to}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-light-grey shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-golden/60 hover:shadow-xl hover:shadow-royal-blue/10"
                  >
                    <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-light-grey">
                      <img
                        src={category.image}
                        alt={category.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-royal-blue shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:bg-royal-blue group-hover:text-golden">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between bg-white p-4 xl:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="min-w-0 truncate whitespace-nowrap font-display text-base font-bold leading-snug text-royal-blue transition-colors group-hover:text-golden-dark xl:text-[18px]">
                          {category.title}
                        </h3>
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-light-grey px-2.5 py-0.5 text-[11px] font-semibold text-royal-blue">
                          {category.itemCount} styles
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-xs text-gray-500">
                        {category.subtitle}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Featured Products */}
        <section id="featured" className="bg-light-grey py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Handpicked Favorites"
              title="Featured Products"
              subtitle="Signature craftsmanship combining refined styling with responsive all-day comfort."
              actionLabel="Browse Full Catalog"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURED_PRODUCTS.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: New Arrivals */}
        <section id="new-arrivals" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Just Dropped"
              title="New Arrivals"
              subtitle="Fresh seasonal releases engineered with lightweight soles and contemporary finishes."
              actionLabel="See What's New"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NEW_ARRIVALS.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7? Wait — keep exact order! 6 = Best Selling, 7 = Special Offers */}
        {/* SECTION 6: Best Selling Products */}
        <section id="best-sellers" className="bg-light-grey py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Customer Icons"
              title="Best Selling Products"
              subtitle="Our most-loved pairs rated 4.8+ stars by thousands of verified Footwear World customers."
              actionLabel="Shop Best Sellers"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BEST_SELLERS.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: Special Offers */}
        <section id="offers" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Exclusive Deals"
              title="Special Offers"
              subtitle="Limited-time seasonal savings crafted to help you step into something extraordinary."
              align="center"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {SPECIAL_OFFERS.map((offer, idx) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`group relative overflow-hidden rounded-3xl border shadow-md ${offer.dark
                    ? 'border-royal-blue bg-royal-blue text-white'
                    : 'border-golden/30 bg-[#F5EFE4] text-dark-black'
                    }`}
                >
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 ${offer.dark
                      ? 'bg-gradient-to-r from-royal-blue-dark/95 via-royal-blue/80 to-royal-blue/15'
                      : 'bg-gradient-to-r from-[#FAF6EE]/95 via-[#FAF6EE]/85 to-transparent'
                      }`}
                  />

                  <div className="relative flex min-h-[300px] flex-col justify-between p-8 sm:min-h-[330px] sm:p-10">
                    <div className="max-w-sm">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${offer.dark
                          ? 'bg-golden text-royal-blue'
                          : 'bg-royal-blue text-golden'
                          }`}
                      >
                        {offer.eyebrow}
                      </span>
                      <h3
                        className={`mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl ${offer.dark ? 'text-white' : 'text-royal-blue'
                          }`}
                      >
                        {offer.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${offer.dark ? 'text-white/80' : 'text-gray-700'
                          }`}
                      >
                        {offer.description}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        to={offer.to}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${offer.dark
                          ? 'bg-golden text-royal-blue hover:bg-golden-light'
                          : 'bg-royal-blue text-white hover:bg-royal-blue-light'
                          }`}
                      >
                        <span>{offer.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>


                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: Why Choose Us */}
        <section id="why-us" className="bg-royal-blue py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="The Footwear World Promise"
              title="Why Choose Us"
              subtitle="Designed around lasting craftsmanship, honest pricing, and effortless service from click to doorstep."
              align="center"
              dark
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = BENEFIT_ICONS[item.icon] || ShieldCheck
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-golden/50 hover:bg-white/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-golden/15 text-golden transition-colors duration-300 group-hover:bg-golden group-hover:text-royal-blue">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 9: Customer Reviews (Auto-Rotating Slider) */}
        <section id="reviews" className="bg-[#F4F5F9] py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mx-auto mb-12 max-w-2xl text-center"
            >
              <p className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AD55]">
                <span className="h-px w-7 bg-[#D6AD55]" />
                <span>VERIFIED VOICES</span>
                <span className="h-px w-7 bg-[#D6AD55]" />
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#192F50] sm:text-4xl">
                Customer Reviews
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                See why discerning shoppers trust Footwear World for comfort that never compromises on style.
              </p>
            </motion.div>

            <div className="relative">
              {/* Slider Controls Row */}
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                  <button
                    type="button"
                    onClick={() => setIsSliderPaused((prev) => !prev)}
                    aria-label={isSliderPaused ? 'Resume auto slider' : 'Pause auto slider'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D6AD55]/45 bg-white text-[#192F50] shadow-sm transition-colors hover:border-[#D6AD55] hover:bg-[#192F50] hover:text-[#D6AD55]"
                  >
                    {isSliderPaused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <span>
                    {isSliderPaused ? 'Paused' : 'Auto-rotating'} ·{' '}
                    <strong className="text-[#192F50]">
                      {activeDot + 1} / {totalReviews}
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevReview}
                    aria-label="Previous review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AD55]/45 bg-white text-[#192F50] shadow-sm transition-all duration-200 hover:border-[#D6AD55] hover:bg-[#192F50] hover:text-[#D6AD55]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextReview}
                    aria-label="Next review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AD55]/45 bg-white text-[#192F50] shadow-sm transition-all duration-200 hover:border-[#D6AD55] hover:bg-[#192F50] hover:text-[#D6AD55]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Smooth Progress Bar */}
              <div className="mb-5 h-1 w-full overflow-hidden rounded-full bg-[#D6AD55]/20">
                {!isSliderPaused && (
                  <motion.div
                    key={trackIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full bg-[#D6AD55]"
                  />
                )}
              </div>

              {/* Real Sliding Horizontal Carousel Track */}
              <div className="-mx-3 overflow-hidden py-3">
                <div
                  onTransitionEnd={handleTrackTransitionEnd}
                  style={{
                    transform: `translate3d(-${(trackIndex * 100) / visibleReviews}%, 0, 0)`,
                    transition: isTransitioning
                      ? 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'none',
                  }}
                  className="flex will-change-transform"
                >
                  {extendedReviews.map((review, idx) => (
                    <div
                      key={`${review.id}-${idx}`}
                      style={{ width: `${100 / visibleReviews}%` }}
                      className="shrink-0 px-3"
                    >
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#D6AD55]/35 bg-white p-7 shadow-[0_10px_30px_rgba(25,47,80,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D6AD55] hover:shadow-[0_16px_38px_rgba(25,47,80,0.12)] sm:p-8">
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D6AD55]/30 via-[#D6AD55] to-[#D6AD55]/30 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        <div className="flex items-center justify-between gap-3">
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${review.rating} out of 5 stars`}
                          >
                            {Array.from({ length: review.rating }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="h-4.5 w-4.5 fill-[#D6AD55] text-[#D6AD55]"
                              />
                            ))}
                          </div>
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6AD55]/12 text-[#D6AD55] transition-colors duration-300 group-hover:bg-[#D6AD55]/20">
                            <Quote className="h-5 w-5" />
                          </span>
                        </div>

                        <p className="mt-5 flex-1 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                          &ldquo;{review.comment}&rdquo;
                        </p>

                        <p className="mt-5 inline-flex w-fit items-center rounded-full border border-[#D6AD55]/35 bg-[#D6AD55]/10 px-3 py-1 text-xs font-semibold text-[#192F50]">
                          Purchased:{' '}
                          <span className="ml-1 text-[#B08832]">{review.product}</span>
                        </p>

                        <div className="mt-5 flex items-center gap-3.5 border-t border-[#D6AD55]/25 pt-5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#192F50] text-sm font-bold text-[#D6AD55] ring-2 ring-[#D6AD55]/45">
                            {review.initials}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#192F50]">
                              {review.name}
                            </p>
                            <p className="text-xs text-gray-500">{review.role}</p>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination Dots */}
              <div
                className="mt-7 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Customer review slides"
              >
                {CUSTOMER_REVIEWS.map((review, idx) => {
                  const isActive = idx === activeDot
                  return (
                    <button
                      key={review.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show review by ${review.name}`}
                      onClick={() => handleDotClick(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${isActive
                        ? 'w-8 bg-[#192F50]'
                        : 'w-2.5 bg-[#D6AD55]/45 hover:bg-[#D6AD55]'
                        }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 10: Footer */}
      <Footer />
    </div>
  )
}
