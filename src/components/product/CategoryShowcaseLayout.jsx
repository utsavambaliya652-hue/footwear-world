import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpDown, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react'
import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import CategoryProductCard from './CategoryProductCard'
import { ROUTES } from '../../routes/routePaths'

const DEFAULT_PRICE_OPTIONS = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-2500', label: 'Under ₹2,500' },
  { value: '2500-4000', label: '₹2,500 – ₹4,000' },
  { value: 'over-4000', label: 'Over ₹4,000' },
]

const SORT_OPTIONS = [
  { value: 'featured', label: 'Sort: Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Products' },
]

export default function CategoryShowcaseLayout({
  title,
  accentWord,
  eyebrow,
  subtitle,
  bannerImage,
  subcategories,
  products,
  priceOptions = DEFAULT_PRICE_OPTIONS,
  priceMatcher,
}) {
  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [selectedSize, setSelectedSize] = useState('all')
  const [selectedColor, setSelectedColor] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const availableSizes = useMemo(() => {
    const set = new Set()
    products.forEach((p) => (p.sizes || []).forEach((s) => set.add(s)))
    return Array.from(set)
  }, [products])

  const availableColors = useMemo(() => {
    const map = new Map()
    products.forEach((p) => {
      ;(p.colors || []).forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c)
      })
    })
    return Array.from(map.values())
  }, [products])

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      if (
        selectedSubcategory !== 'All' &&
        product.subcategory !== selectedSubcategory
      ) {
        return false
      }
      if (priceRange !== 'all') {
        if (priceMatcher) {
          if (!priceMatcher(product.price, priceRange)) return false
        } else {
          if (priceRange === 'under-2500' && product.price >= 2500) return false
          if (
            priceRange === '2500-4000' &&
            (product.price < 2500 || product.price > 4000)
          ) {
            return false
          }
          if (priceRange === 'over-4000' && product.price <= 4000) return false
        }
      }
      if (selectedSize !== 'all' && !(product.sizes || []).includes(selectedSize)) {
        return false
      }
      if (
        selectedColor !== 'all' &&
        !(product.colors || []).some((c) => c.name === selectedColor)
      ) {
        return false
      }
      return true
    })

    const sorted = [...list]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
    }
    return sorted
  }, [
    products,
    selectedSubcategory,
    priceRange,
    priceMatcher,
    selectedSize,
    selectedColor,
    sortBy,
  ])

  const hasActiveFilters =
    selectedSubcategory !== 'All' ||
    priceRange !== 'all' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all' ||
    sortBy !== 'featured'

  const handleReset = () => {
    setSelectedSubcategory('All')
    setPriceRange('all')
    setSelectedSize('all')
    setSelectedColor('all')
    setSortBy('featured')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-dark-black">
      <Navbar />

      <main className="flex-1 bg-white">
        {/* Category Hero Banner */}
        <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#192F50] text-white sm:min-h-[300px]">
          <img
            src={bannerImage}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102038]/95 via-[#192F50]/88 to-[#192F50]/65" />

          <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex items-center gap-2 text-xs font-medium text-white/70"
              >
                <Link
                  to={ROUTES.HOME}
                  className="transition-colors hover:text-[#D6AD55]"
                >
                  Home
                </Link>
                <span>/</span>
                <Link
                  to={ROUTES.PRODUCTS}
                  className="transition-colors hover:text-[#D6AD55]"
                >
                  Products
                </Link>
                <span>/</span>
                <span className="text-[#D6AD55]">{title}</span>
              </nav>

              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6AD55]/45 bg-[#102038]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AD55]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{eyebrow}</span>
              </p>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                {accentWord ? (
                  <>
                    {title.replace(accentWord, '').trim()}{' '}
                    <span className="text-[#D6AD55]">{accentWord}</span>
                  </>
                ) : (
                  title
                )}
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Subcategories + Filters & Sorting */}
        <section className="border-b border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Subcategory Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {['All', ...subcategories].map((sub) => {
                const isActive = selectedSubcategory === sub
                const count =
                  sub === 'All'
                    ? products.length
                    : products.filter((p) => p.subcategory === sub).length
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-[#192F50] text-white shadow-sm'
                        : 'bg-[#F4F5F9] text-[#192F50] hover:bg-[#D6AD55]/25'
                    }`}
                  >
                    <span>{sub}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? 'bg-[#D6AD55] text-[#192F50]'
                          : 'bg-white text-[#192F50]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Filters & Sorting Row */}
            <div className="mt-5 flex flex-col gap-4 border-t border-gray-100 pt-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {/* Price Filter */}
                <label className="relative inline-flex items-center">
                  <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#192F50]" />
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    aria-label="Filter by price"
                    className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-[#F4F5F9] py-2 pl-10 pr-8 text-xs font-semibold text-[#192F50] transition-colors focus:border-[#192F50] focus:bg-white focus:outline-none sm:text-sm"
                  >
                    {priceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Size Filter */}
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  aria-label="Filter by size"
                  className="cursor-pointer rounded-full border border-gray-200 bg-[#F4F5F9] px-4 py-2 text-xs font-semibold text-[#192F50] transition-colors focus:border-[#192F50] focus:bg-white focus:outline-none sm:text-sm"
                >
                  <option value="all">All Sizes</option>
                  {availableSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>

                {/* Color Filter */}
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  aria-label="Filter by color"
                  className="cursor-pointer rounded-full border border-gray-200 bg-[#F4F5F9] px-4 py-2 text-xs font-semibold text-[#192F50] transition-colors focus:border-[#192F50] focus:bg-white focus:outline-none sm:text-sm"
                >
                  <option value="all">All Colors</option>
                  {availableColors.map((color) => (
                    <option key={color.name} value={color.name}>
                      {color.name}
                    </option>
                  ))}
                </select>

                {/* Quick Color Swatch Dots */}
                <div className="hidden items-center gap-1.5 pl-1 xl:flex">
                  {availableColors.map((color) => {
                    const active = selectedColor === color.name
                    return (
                      <button
                        key={color.name}
                        type="button"
                        title={color.name}
                        aria-label={`Filter color ${color.name}`}
                        onClick={() =>
                          setSelectedColor(active ? 'all' : color.name)
                        }
                        style={{ backgroundColor: color.hex }}
                        className={`h-5 w-5 rounded-full border transition-transform ${
                          active
                            ? 'scale-115 border-[#D6AD55] ring-2 ring-[#192F50]'
                            : 'border-gray-300 hover:scale-110'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Sort Dropdown */}
                <label className="relative inline-flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#192F50]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-[#F4F5F9] py-2 pl-10 pr-8 text-xs font-semibold text-[#192F50] transition-colors focus:border-[#192F50] focus:bg-white focus:outline-none sm:text-sm"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <span className="text-xs font-medium text-gray-500 sm:text-sm">
                  Showing{' '}
                  <strong className="text-[#192F50]">
                    {filteredProducts.length}
                  </strong>{' '}
                  of {products.length}
                </span>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D6AD55]/60 bg-[#D6AD55]/10 px-3 py-1.5 text-xs font-semibold text-[#192F50] transition-colors hover:bg-[#D6AD55]/25"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="bg-[#F4F5F9]/55 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product, index) => (
                  <CategoryProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm"
              >
                <h2 className="font-display text-2xl font-bold text-[#192F50]">
                  No Matching Styles
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  No footwear matches your selected price, size, or color
                  filters. Reset to explore the full collection.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#192F50] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D6AD55] hover:text-[#192F50]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
