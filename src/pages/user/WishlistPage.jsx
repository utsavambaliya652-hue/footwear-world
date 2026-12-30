import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Heart,
  ShoppingBag,
  Star,
  Trash2,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import useWishlist from '../../hooks/useWishlist'
import useCart from '../../hooks/useCart'
import { formatCurrency } from '../../utils/formatCurrency'
import { ROUTES } from '../../routes/routePaths'

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [addedIds, setAddedIds] = useState({})
  const [movedAll, setMovedAll] = useState(false)

  const handleAddToCart = (product) => {
    addToCart(product, product.defaultSize || 'US 9', 1)
    setAddedIds((prev) => ({ ...prev, [product.id]: true }))
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }))
    }, 1500)
  }

  const handleMoveAllToCart = () => {
    items.forEach((product) => {
      addToCart(product, product.defaultSize || 'US 9', 1)
    })
    setMovedAll(true)
    window.setTimeout(() => setMovedAll(false), 1800)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-dark-black">
      <Navbar />

      <main className="flex-1 bg-white">
        {/* Page Header */}
        <section className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-xs font-medium text-gray-500 sm:text-sm"
            >
              <Link
                to={ROUTES.HOME}
                className="transition-colors hover:text-[#192F50]"
              >
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-pink-600">Wishlist</span>
            </nav>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-50 text-pink-500 shadow-sm ring-1 ring-pink-100">
                  <Heart className="h-6 w-6 fill-pink-500" />
                </span>
                <div>
                  <h1 className="font-display text-3xl font-bold tracking-tight text-[#192F50] sm:text-4xl">
                    My Wishlist
                  </h1>
                  <p className="mt-1 text-sm text-gray-500 sm:text-base">
                    {items.length === 0
                      ? 'Save your favorite footwear pairs here for quick access.'
                      : `${items.length} saved ${items.length === 1 ? 'item' : 'items'} ready to move into your bag.`}
                  </p>
                </div>
              </div>

              {items.length > 0 && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleMoveAllToCart}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 ${
                      movedAll
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#192F50] text-white hover:bg-pink-500'
                    }`}
                  >
                    {movedAll ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>All Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>Add All to Cart</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={clearWishlist}
                    className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-4 py-2.5 text-sm font-semibold text-pink-600 transition-colors hover:bg-pink-100"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Clear All</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Wishlist Content */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {items.length === 0 ? (
              /* Empty Wishlist State */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mx-auto max-w-lg rounded-3xl border border-gray-100 bg-white px-8 py-16 text-center shadow-lg shadow-[#192F50]/5"
              >
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-pink-50 ring-8 ring-pink-50/50">
                  <Heart className="h-11 w-11 text-pink-500" strokeWidth={1.8} />
                </div>

                <h2 className="mt-7 font-display text-3xl font-bold text-[#192F50]">
                  Your Wishlist is Empty
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-500 sm:text-base">
                  Tap the heart icon on any pair of shoes or sandals you love to
                  save it here for later.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to={ROUTES.PRODUCTS}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#192F50] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-pink-500"
                  >
                    <span>Explore Footwear</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={ROUTES.HOME}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#192F50] transition-colors hover:border-pink-300 hover:text-pink-600"
                  >
                    Back to Home
                  </Link>
                </div>
              </motion.div>
            ) : (
              /* Wishlist Grid */
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {items.map((product, index) => {
                    const isAdded = Boolean(addedIds[product.id])
                    const discountPercent = product.originalPrice
                      ? Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100,
                        )
                      : 0

                    return (
                      <motion.article
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(index * 0.05, 0.2),
                        }}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-pink-300 hover:shadow-xl hover:shadow-[#192F50]/10"
                      >
                        {/* Image */}
                        <div className="relative aspect-square overflow-hidden bg-[#F5F7FA]">
                          <Link
                            to={`/products/${product.id}`}
                            className="block h-full w-full"
                            aria-label={`View ${product.name}`}
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                            />
                          </Link>

                          {discountPercent > 0 && (
                            <span className="absolute left-3 top-3 rounded-full bg-pink-500 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                              -{discountPercent}%
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => removeFromWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            title="Remove from Wishlist"
                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-pink-500 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-pink-500 hover:text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Details */}
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                              {product.categoryLabel || 'Footwear'}
                            </span>
                            <div className="flex items-center gap-1 text-xs font-semibold text-[#192F50]">
                              <Star className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
                              <span>{Number(product.rating || 4.8).toFixed(1)}</span>
                              {product.reviews && (
                                <span className="font-normal text-gray-400">
                                  ({product.reviews})
                                </span>
                              )}
                            </div>
                          </div>

                          <Link
                            to={`/products/${product.id}`}
                            className="mt-2 font-display text-lg font-semibold leading-snug text-[#192F50] transition-colors hover:text-pink-600"
                          >
                            {product.name}
                          </Link>

                          {/* Price */}
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-lg font-bold text-[#192F50]">
                              {formatCurrency(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                {formatCurrency(product.originalPrice)}
                              </span>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="mt-auto flex flex-col gap-2 pt-5">
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product)}
                              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#192F50] text-white hover:bg-pink-500'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-4 w-4" />
                                  <span>Added to Cart</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="h-4 w-4" />
                                  <span>Add to Cart</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => removeFromWishlist(product.id)}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-pink-300 hover:bg-pink-50 hover:text-pink-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove from Wishlist</span>
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    )
                  })}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Subtle Continue Shopping Link when items exist */}
            {items.length > 0 && (
              <div className="mt-12 text-center">
                <Link
                  to={ROUTES.PRODUCTS}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#192F50] transition-colors hover:text-pink-600"
                >
                  <span>Continue Exploring Footwear</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
