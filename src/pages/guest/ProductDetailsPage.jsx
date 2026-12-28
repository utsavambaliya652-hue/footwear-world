import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionHeading from '../../components/common/SectionHeading'
import ProductCard from '../../components/product/ProductCard'
import useCart from '../../hooks/useCart'
import useWishlist from '../../hooks/useWishlist'
import {
  BEST_SELLERS,
  FEATURED_PRODUCTS,
  NEW_ARRIVALS,
} from '../../data/homeData'
import { ALL_CATEGORY_PRODUCTS } from '../../data/categoryCatalog'
import { formatCurrency } from '../../utils/formatCurrency'
import { ROUTES } from '../../routes/routePaths'

const ALL_PRODUCTS = [
  ...ALL_CATEGORY_PRODUCTS,
  ...FEATURED_PRODUCTS,
  ...NEW_ARRIVALS,
  ...BEST_SELLERS,
]

const SIZES_BY_CATEGORY = {
  mens: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
  womens: ['US 5', 'US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
  kids: ['US 1Y', 'US 2Y', 'US 3Y', 'US 4Y', 'US 5Y', 'US 6Y'],
  sports: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
  sandals: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
}

const DESCRIPTIONS_BY_CATEGORY = {
  mens: 'Crafted with carefully selected uppers, a breathable interior lining, and a shock-absorbing outsole engineered for confident all-day wear from office hours to weekend outings.',
  womens: 'Thoughtfully contoured for poised elegance and lasting comfort, pairing refined finishes with cushioned insoles and balanced support that move effortlessly with every step.',
  kids: 'Built for active days with lightweight cushioning, durable grip soles, and soft padded collars that keep growing feet supported, breathable, and comfortable.',
  sports: 'Engineered for high performance with responsive cushioning, breathable uppers, and high-traction rubber outsoles built for running, gym workouts, and outdoor movement.',
  sandals: 'Designed for warm-weather ease with supple straps, contoured arch support, and a flexible non-slip footbed that adapts naturally to your stride.',
}

const HIGHLIGHTS_BY_CATEGORY = {
  mens: [
    'Premium full-grain & breathable upper construction',
    'Responsive cushioned footbed for all-day comfort',
    'Durable stitched rubber outsole with reliable traction',
    'Tailored silhouette suited for smart-casual or formal wear',
  ],
  womens: [
    'Soft leather-lined interior prevents chafing',
    'Balanced ergonomic heel/sole geometry for stability',
    'Brushed golden hardware with refined detailing',
    'Effortless transition from daytime to evening wear',
  ],
  kids: [
    'Lightweight breathable upper keeps feet cool',
    'Reinforced toe cap & flexible non-marking sole',
    'Soft ankle padding for blister-free play',
    'Easy-clean surface built for everyday adventures',
  ],
  sports: [
    'High-breathability engineered knit & mesh upper',
    'Energy-returning foam midsole absorbs impact',
    'Multi-directional rubber tread for confident grip',
    'Lightweight construction built for long training sessions',
  ],
  sandals: [
    'Supple cross-strap upper with adjustable buckle fit',
    'Contoured cork/cushioned footbed for arch comfort',
    'Breathable open design ideal for warm climates',
    'Textured outsole for steady grip on every surface',
  ],
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  const product = useMemo(
    () => ALL_PRODUCTS.find((item) => item.id === id),
    [id],
  )

  const sizes = product
    ? product.sizes || SIZES_BY_CATEGORY[product.category] || SIZES_BY_CATEGORY.mens
    : SIZES_BY_CATEGORY.mens

  const [selectedSizeByProduct, setSelectedSizeByProduct] = useState({})
  const [selectedColorByProduct, setSelectedColorByProduct] = useState({})
  const [activeImageByProduct, setActiveImageByProduct] = useState({})
  const [quantity, setQuantity] = useState(1)
  const [addedFeedback, setAddedFeedback] = useState(false)

  const selectedSize = product
    ? selectedSizeByProduct[product.id] || product.defaultSize || sizes[0]
    : sizes[0]

  const selectedColor = product?.colors?.length
    ? selectedColorByProduct[product.id] || product.colors[0].name
    : null

  const gallery = product?.gallery?.length
    ? product.gallery
    : product
      ? [product.image]
      : []

  const activeImage = product
    ? activeImageByProduct[product.id] || gallery[0] || product.image
    : ''

  const relatedProducts = useMemo(() => {
    if (!product) return ALL_PRODUCTS.slice(0, 4)
    const sameCategory = ALL_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    const others = ALL_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category,
    )
    return [...sameCategory, ...others].slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-20">
          <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h1 className="font-display text-3xl font-bold text-royal-blue">
              Product Not Found
            </h1>
            <p className="mt-3 text-sm text-gray-600">
              We couldn&apos;t find the footwear item you&apos;re looking for.
              It may have been moved or is no longer available.
            </p>
            <Link
              to={ROUTES.PRODUCTS}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-golden hover:text-royal-blue"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Products</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const wishlisted = isInWishlist(product.id)
  const discountPercent = product.originalPrice
    ? Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) * 100,
    )
    : 0

  const handleSizeSelect = (size) => {
    setSelectedSizeByProduct((prev) => ({ ...prev, [product.id]: size }))
  }

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1))
  const handleIncrease = () => setQuantity((prev) => Math.min(10, prev + 1))

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity)
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1800)
  }

  const description =
    product.description ||
    DESCRIPTIONS_BY_CATEGORY[product.category] ||
    DESCRIPTIONS_BY_CATEGORY.mens
  const highlights =
    HIGHLIGHTS_BY_CATEGORY[product.category] || HIGHLIGHTS_BY_CATEGORY.mens

  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb Bar */}
        <div className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-gray-500 sm:text-sm"
            >
              <Link
                to={ROUTES.HOME}
                className="transition-colors hover:text-royal-blue"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                to={ROUTES.PRODUCTS}
                className="transition-colors hover:text-royal-blue"
              >
                Products
              </Link>
              <span>/</span>
              <Link
                to={`/category/${product.category}`}
                className="transition-colors hover:text-royal-blue"
              >
                {product.categoryLabel}
              </Link>
              <span>/</span>
              <span className="truncate font-semibold text-royal-blue">
                {product.name}
              </span>
            </nav>

            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-blue transition-colors hover:text-golden-dark sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Catalog</span>
            </Link>
          </div>
        </div>

        {/* Product Main Details Section */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Large Product Image */}
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <div className="space-y-3">
                  <div className="group relative aspect-square overflow-hidden rounded-2xl border border-gray-200/80 bg-light-grey shadow-sm">
                    <img
                      src={activeImage}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {product.badge && (
                        <span
                          className={`rounded-full px-3.5 py-1 text-xs font-bold tracking-wide shadow-sm ${product.badge === 'Best Seller'
                            ? 'bg-golden text-royal-blue'
                            : product.badge === 'New'
                              ? 'bg-royal-blue text-white'
                              : 'bg-white text-royal-blue'
                            }`}
                        >
                          {product.badge}
                        </span>
                      )}
                      {discountPercent > 0 && (
                        <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                          -{discountPercent}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  {gallery.length > 1 && (
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {gallery.map((imgSrc, imgIdx) => {
                        const isActive = activeImage === imgSrc
                        return (
                          <button
                            key={`${imgSrc}-${imgIdx}`}
                            type="button"
                            onClick={() =>
                              setActiveImageByProduct((prev) => ({
                                ...prev,
                                [product.id]: imgSrc,
                              }))
                            }
                            aria-label={`View image ${imgIdx + 1}`}
                            className={`aspect-square overflow-hidden rounded-xl border-2 bg-light-grey transition-all ${
                              isActive
                                ? 'border-[#D6AD55] shadow-md'
                                : 'border-transparent opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgSrc}
                              alt={`${product.name} view ${imgIdx + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Right: Product Info & Controls */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="flex flex-col lg:col-span-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-royal-blue">
                    {product.categoryLabel} Collection
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-dark-black">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${idx < Math.round(product.rating)
                            ? 'fill-golden text-golden'
                            : 'text-gray-300'
                            }`}
                        />
                      ))}
                    </div>
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="font-normal text-gray-500">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                </div>

                <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-royal-blue sm:text-4xl">
                  {product.name}
                </h1>

                {/* Price */}
                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-bold text-dark-black">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        Save{' '}
                        {formatCurrency(product.originalPrice - product.price)}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {description}
                </p>

                {/* Available Colors */}
                {product.colors?.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-blue">
                        Available Colors
                      </p>
                      <span className="text-xs font-medium text-gray-500">
                        Selected:{' '}
                        <strong className="text-royal-blue">{selectedColor}</strong>
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      {product.colors.map((color) => {
                        const active = selectedColor === color.name
                        return (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() =>
                              setSelectedColorByProduct((prev) => ({
                                ...prev,
                                [product.id]: color.name,
                              }))
                            }
                            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? 'border-[#192F50] bg-[#192F50] text-white shadow-sm'
                                : 'border-gray-200 bg-light-grey text-royal-blue hover:border-[#D6AD55]'
                            }`}
                          >
                            <span
                              style={{ backgroundColor: color.hex }}
                              className="h-3.5 w-3.5 rounded-full border border-white/60 shadow-inner"
                            />
                            <span>{color.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Available Sizes */}
                <div className="mt-7">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-blue">
                      Select Size
                    </p>
                    <span className="text-xs font-medium text-gray-500">
                      Selected: <strong className="text-royal-blue">{selectedSize}</strong>
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                    {sizes.map((size) => {
                      const active = selectedSize === size
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => handleSizeSelect(size)}
                          className={`rounded-xl border py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${active
                            ? 'border-royal-blue bg-royal-blue text-white shadow-sm'
                            : 'border-gray-200 bg-light-grey text-royal-blue hover:border-golden hover:bg-white'
                            }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                  {/* Quantity Stepper */}
                  <div className="inline-flex w-fit items-center rounded-full border border-gray-200 bg-light-grey p-1">
                    <button
                      type="button"
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-royal-blue shadow-sm transition-colors hover:bg-golden hover:text-royal-blue disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-dark-black">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={handleIncrease}
                      disabled={quantity >= 10}
                      aria-label="Increase quantity"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-royal-blue shadow-sm transition-colors hover:bg-golden hover:text-royal-blue disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-md transition-all duration-200 ${addedFeedback
                      ? 'bg-emerald-600 text-white'
                      : 'bg-royal-blue text-white hover:-translate-y-0.5 hover:bg-golden hover:text-royal-blue'
                      }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Cart ({quantity})</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>
                          Add to Cart — {formatCurrency(product.price * quantity)}
                        </span>
                      </>
                    )}
                  </button>

                  {/* Add to Wishlist */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                    }
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition-all duration-200 ${wishlisted
                      ? 'border-royal-blue bg-royal-blue text-golden'
                      : 'border-gray-200 bg-white text-royal-blue hover:border-golden hover:bg-golden/10'
                      }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${wishlisted ? 'fill-golden' : ''}`}
                    />
                    <span className="sm:hidden lg:inline">
                      {wishlisted ? 'Saved' : 'Wishlist'}
                    </span>
                  </button>
                </div>

                {/* Product Specifications */}
                {product.specifications && (
                  <div className="mt-7 border-t border-gray-100 pt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-blue">
                      Product Specifications
                    </p>
                    <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div
                          key={key}
                          className="rounded-xl border border-gray-100 bg-light-grey px-3.5 py-2.5"
                        >
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                            {key}
                          </dt>
                          <dd className="mt-0.5 text-xs font-semibold text-royal-blue">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* Highlights */}
                <div className="mt-8 border-t border-gray-100 pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-blue">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-gray-600"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-golden-dark" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Guarantees */}
                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-gray-100 pt-6 sm:grid-cols-3">
                  <div className="flex items-center gap-2.5 rounded-xl bg-light-grey p-3">
                    <Truck className="h-4 w-4 shrink-0 text-golden-dark" />
                    <span className="text-xs font-medium text-royal-blue">
                      Free Delivery Above ₹999
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl bg-light-grey p-3">
                    <RotateCcw className="h-4 w-4 shrink-0 text-golden-dark" />
                    <span className="text-xs font-medium text-royal-blue">
                      30-Day Easy Returns
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl bg-light-grey p-3">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-golden-dark" />
                    <span className="text-xs font-medium text-royal-blue">
                      Quality Guaranteed
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Related Footwear Section */}
        <section className="pb-16 pt-4 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="You May Also Like"
              title="Related Footwear"
              subtitle="More signature styles curated to pair with your wardrobe."
              actionLabel="View All Products"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
