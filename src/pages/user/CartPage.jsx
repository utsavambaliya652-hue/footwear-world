import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import useCart from '../../hooks/useCart'
import useWishlist from '../../hooks/useWishlist'
import { formatCurrency } from '../../utils/formatCurrency'
import { ROUTES } from '../../routes/routePaths'

const FREE_SHIPPING_THRESHOLD = 999
const STANDARD_SHIPPING_FEE = 99

export default function CartPage() {
  const { items, totalItems, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart()
  const { addToWishlist } = useWishlist()

  const shippingFee =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE
  const total = subtotal + shippingFee
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  )

  const handleMoveToWishlist = (item) => {
    addToWishlist(item.product)
    removeFromCart(item.key)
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
              <span className="font-semibold text-pink-600">Shopping Bag</span>
            </nav>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#192F50] text-white shadow-sm">
                  <ShoppingBag className="h-6 w-6" />
                </span>
                <div>
                  <h1 className="font-display text-3xl font-bold tracking-tight text-[#192F50] sm:text-4xl">
                    Shopping Bag
                  </h1>
                  <p className="mt-1 text-sm text-gray-500 sm:text-base">
                    {items.length === 0
                      ? 'Review your selected footwear and proceed to checkout.'
                      : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} in your bag ready for checkout.`}
                  </p>
                </div>
              </div>

              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-4 py-2.5 text-sm font-semibold text-pink-600 transition-colors hover:bg-pink-100"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear Bag</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Cart Content */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {items.length === 0 ? (
              /* Empty Cart State */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mx-auto max-w-lg rounded-3xl border border-gray-100 bg-white px-8 py-16 text-center shadow-lg shadow-[#192F50]/5"
              >
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-pink-50 ring-8 ring-pink-50/50">
                  <ShoppingBag
                    className="h-11 w-11 text-[#192F50]"
                    strokeWidth={1.8}
                  />
                </div>

                <h2 className="mt-7 font-display text-3xl font-bold text-[#192F50]">
                  Your Shopping Bag is Empty
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-500 sm:text-base">
                  Looks like you haven&apos;t added any footwear yet. Explore
                  our collection and find your perfect pair.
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
                    to={ROUTES.WISHLIST}
                    className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-6 py-3.5 text-sm font-semibold text-pink-600 transition-colors hover:bg-pink-100"
                  >
                    <Heart className="h-4 w-4" />
                    <span>View Wishlist</span>
                  </Link>
                </div>
              </motion.div>
            ) : (
              /* Cart Items + Sticky Summary Grid */
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left: Cart Items List */}
                <div className="space-y-4 lg:col-span-8">
                  {/* Free Shipping Progress Card */}
                  <div className="rounded-2xl border border-gray-100 bg-[#F7F9FC] p-5">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="inline-flex items-center gap-2 font-medium text-[#192F50]">
                        <Truck className="h-4 w-4 text-pink-500" />
                        {remainingForFreeShipping > 0 ? (
                          <>
                            Add{' '}
                            <strong className="text-pink-600">
                              {formatCurrency(remainingForFreeShipping)}
                            </strong>{' '}
                            more for <strong>Free Delivery</strong>
                          </>
                        ) : (
                          <strong className="text-emerald-700">
                            You unlocked Free Delivery!
                          </strong>
                        )}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {freeShippingProgress}%
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${freeShippingProgress}%` }}
                        transition={{ duration: 0.45 }}
                        className={`h-full rounded-full ${
                          remainingForFreeShipping === 0
                            ? 'bg-emerald-500'
                            : 'bg-pink-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Items */}
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => {
                      const lineTotal =
                        Number(item.product.price || 0) * item.quantity
                      return (
                        <motion.article
                          key={item.key}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -24 }}
                          transition={{ duration: 0.3 }}
                          className="group flex flex-col gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:border-pink-200 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                        >
                          {/* Image */}
                          <Link
                            to={`/products/${item.product.id}`}
                            className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#F5F7FA] sm:h-28 sm:w-28"
                            aria-label={`View ${item.product.name}`}
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                            />
                          </Link>

                          {/* Info */}
                          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                                  {item.product.categoryLabel || 'Footwear'}
                                </span>
                                <span className="rounded-full bg-[#192F50]/5 px-2.5 py-0.5 text-[11px] font-semibold text-[#192F50]">
                                  Size: {item.size}
                                </span>
                              </div>

                              <Link
                                to={`/products/${item.product.id}`}
                                className="mt-1.5 block font-display text-lg font-semibold text-[#192F50] transition-colors hover:text-pink-600"
                              >
                                {item.product.name}
                              </Link>

                              <p className="mt-1 text-sm font-medium text-gray-500">
                                Unit price:{' '}
                                <span className="font-semibold text-[#192F50]">
                                  {formatCurrency(item.product.price)}
                                </span>
                              </p>

                              {/* Secondary Actions */}
                              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
                                <button
                                  type="button"
                                  onClick={() => handleMoveToWishlist(item)}
                                  className="inline-flex items-center gap-1 text-gray-500 transition-colors hover:text-pink-600"
                                >
                                  <Heart className="h-3.5 w-3.5" />
                                  <span>Move to Wishlist</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.key)}
                                  className="inline-flex items-center gap-1 text-gray-500 transition-colors hover:text-red-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>

                            {/* Quantity & Line Total */}
                            <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-3">
                              <p className="text-lg font-bold text-[#192F50]">
                                {formatCurrency(lineTotal)}
                              </p>

                              <div className="inline-flex items-center rounded-full border border-gray-200 bg-[#F7F9FC] p-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity - 1)
                                  }
                                  aria-label={`Decrease quantity of ${item.product.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#192F50] shadow-sm transition-colors hover:bg-pink-500 hover:text-white"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span
                                  className="w-10 text-center text-sm font-bold text-[#192F50]"
                                  aria-label="Quantity"
                                >
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity + 1)
                                  }
                                  aria-label={`Increase quantity of ${item.product.name}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#192F50] shadow-sm transition-colors hover:bg-pink-500 hover:text-white"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>

                  <div className="pt-2">
                    <Link
                      to={ROUTES.PRODUCTS}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#192F50] transition-colors hover:text-pink-600"
                    >
                      <span>Continue Shopping</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Right: Order Summary */}
                <motion.aside
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-lg shadow-[#192F50]/5 sm:p-8 lg:sticky lg:top-28 lg:col-span-4"
                >
                  <h2 className="font-display text-2xl font-bold text-[#192F50]">
                    Order Summary
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Taxes and delivery calculated automatically.
                  </p>

                  <dl className="mt-6 space-y-3.5 border-b border-gray-100 pb-5 text-sm">
                    <div className="flex items-center justify-between text-gray-600">
                      <dt>Subtotal ({totalItems} items)</dt>
                      <dd className="font-semibold text-[#192F50]">
                        {formatCurrency(subtotal)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <dt>Shipping</dt>
                      <dd
                        className={`font-semibold ${
                          shippingFee === 0
                            ? 'text-emerald-600'
                            : 'text-[#192F50]'
                        }`}
                      >
                        {shippingFee === 0
                          ? 'FREE'
                          : formatCurrency(shippingFee)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="text-base font-bold text-[#192F50]">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-[#192F50]">
                      {formatCurrency(total)}
                    </span>
                  </div>

                  <Link
                    to={ROUTES.CHECKOUT}
                    className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#192F50] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-pink-500"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to={ROUTES.WISHLIST}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-6 py-2.5 text-xs font-semibold text-pink-600 transition-colors hover:bg-pink-100"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>Add from Wishlist</span>
                  </Link>

                  {/* Trust Badges */}
                  <div className="mt-6 space-y-2.5 border-t border-gray-100 pt-5 text-xs text-gray-600">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-pink-500" />
                      <span>100% authentic quality-checked footwear</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <RotateCcw className="h-4 w-4 shrink-0 text-pink-500" />
                      <span>Easy 30-day size exchanges &amp; returns</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Truck className="h-4 w-4 shrink-0 text-pink-500" />
                      <span>
                        Free delivery on orders above{' '}
                        {formatCurrency(FREE_SHIPPING_THRESHOLD)}
                      </span>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
