import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
  // Sparkles,
  X,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/product/ProductCard'
import { ALL_CATEGORY_PRODUCTS } from '../../data/categoryCatalog'
import { ROUTES } from '../../routes/routePaths'

const ALL_PRODUCTS = ALL_CATEGORY_PRODUCTS

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Footwear' },
  { value: 'mens', label: "Men's" },
  { value: 'womens', label: "Women's" },
  { value: 'kids', label: 'Kids' },
  { value: 'sports', label: 'Sports' },
  { value: 'sandals', label: 'Sandals' },
]

const PRICE_OPTIONS = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-1800', label: 'Under ₹1,800' },
  { value: '1800-3000', label: '₹1,800 – ₹3,000' },
  { value: 'over-3000', label: 'Over ₹3,000' },
]

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'New Arrivals First' },
]

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') || 'all'
  const selectedCategory = CATEGORY_OPTIONS.some((c) => c.value === rawCategory)
    ? rawCategory
    : 'all'

  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const subcategoryOptions = useMemo(() => {
    if (selectedCategory === 'all') return []
    const set = new Set()
    ALL_PRODUCTS.forEach((p) => {
      if (p.category === selectedCategory && p.subcategory) {
        set.add(p.subcategory)
      }
    })
    return Array.from(set)
  }, [selectedCategory])

  const handleCategoryChange = (value) => {
    setSelectedSubcategory('All')
    const next = new URLSearchParams(searchParams)
    if (value === 'all') {
      next.delete('category')
    } else {
      next.set('category', value)
    }
    setSearchParams(next, { replace: true })
  }

  const handleResetFilters = () => {
    setSelectedSubcategory('All')
    setSearchQuery('')
    setPriceRange('all')
    setSortBy('featured')
    const next = new URLSearchParams(searchParams)
    next.delete('category')
    setSearchParams(next, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = ALL_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false
      }
      if (
        selectedCategory !== 'all' &&
        selectedSubcategory !== 'All' &&
        product.subcategory !== selectedSubcategory
      ) {
        return false
      }
      if (query) {
        const matchesName = product.name.toLowerCase().includes(query)
        const matchesCategory = (product.categoryLabel || '')
          .toLowerCase()
          .includes(query)
        const matchesSubcategory = (product.subcategory || '')
          .toLowerCase()
          .includes(query)
        if (!matchesName && !matchesCategory && !matchesSubcategory) return false
      }
      if (priceRange === 'under-1800' && product.price >= 1800) return false
      if (
        priceRange === '1800-3000' &&
        (product.price < 1800 || product.price > 3000)
      ) {
        return false
      }
      if (priceRange === 'over-3000' && product.price <= 3000) return false
      return true
    })

    const sorted = [...list]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
    }
    return sorted
  }, [selectedCategory, selectedSubcategory, searchQuery, priceRange, sortBy])

  const activeCategoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === selectedCategory)?.label ||
    'All Footwear'

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedSubcategory !== 'All' ||
    searchQuery.trim() !== '' ||
    priceRange !== 'all' ||
    sortBy !== 'featured'

  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      <Navbar />

      <main className="flex-1">
        {/* Page Header Banner */}
        <section className="relative overflow-hidden bg-royal-blue text-white">
          <img
            src="/images/banners/hero-footwear.jpg"
            alt="Footwear World collection banner"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-royal-blue-dark/95 via-royal-blue/88 to-royal-blue/70" />

          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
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
                  className="transition-colors hover:text-golden"
                >
                  Home
                </Link>
                <span>/</span>
                <span className="text-golden">Products</span>
              </nav>

              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-golden/40 bg-royal-blue-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-golden backdrop-blur-sm">
                {/* <Sparkles className="h-3.5 w-3.5" /> */}
                Full Collection
              </p>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Explore Our <span className="text-golden">Footwear</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Browse handcrafted sneakers, leather oxfords, elegant heels,
                kids essentials, and comfort sandals — filter by style, price,
                or rating to find your perfect fit.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters, Search & Sort Controls */}
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Top row: Search + Price + Sort */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 lg:max-w-md">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sneakers, oxfords, heels, sandals..."
                  aria-label="Search products"
                  className="w-full rounded-full border border-gray-200 bg-light-grey py-2.5 pl-11 pr-10 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:border-royal-blue focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-200 hover:text-dark-black"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Price Filter & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <label className="relative inline-flex items-center">
                  <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-4 w-4 text-royal-blue" />
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    aria-label="Filter by price range"
                    className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-light-grey py-2.5 pl-10 pr-8 text-sm font-medium text-royal-blue transition-colors focus:border-royal-blue focus:bg-white focus:outline-none"
                  >
                    {PRICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="relative inline-flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-3.5 h-4 w-4 text-royal-blue" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-light-grey py-2.5 pl-10 pr-8 text-sm font-medium text-royal-blue transition-colors focus:border-royal-blue focus:bg-white focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORY_OPTIONS.map((cat) => {
                  const isActive = selectedCategory === cat.value
                  const count =
                    cat.value === 'all'
                      ? ALL_PRODUCTS.length
                      : ALL_PRODUCTS.filter((p) => p.category === cat.value)
                        .length
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => handleCategoryChange(cat.value)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${isActive
                        ? 'bg-royal-blue text-white shadow-sm'
                        : 'bg-light-grey text-royal-blue hover:bg-golden/25'
                        }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive
                          ? 'bg-golden text-royal-blue'
                          : 'bg-white text-royal-blue'
                          }`}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-3 text-xs font-medium text-gray-500 sm:text-sm">
                <span>
                  Showing{' '}
                  <strong className="text-royal-blue">
                    {filteredProducts.length}
                  </strong>{' '}
                  of {ALL_PRODUCTS.length} products
                  {selectedCategory !== 'all' && ` in ${activeCategoryLabel}`}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 rounded-full border border-royal-blue/20 px-3 py-1 text-xs font-semibold text-royal-blue transition-colors hover:border-golden hover:text-golden-dark"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Subcategory Variety Pills (shown when a specific category is selected) */}
            {selectedCategory !== 'all' && subcategoryOptions.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                <span className="mr-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  {activeCategoryLabel} Varieties:
                </span>
                {['All', ...subcategoryOptions].map((sub) => {
                  const isActive = selectedSubcategory === sub
                  const subCount =
                    sub === 'All'
                      ? ALL_PRODUCTS.filter(
                          (p) => p.category === selectedCategory,
                        ).length
                      : ALL_PRODUCTS.filter(
                          (p) =>
                            p.category === selectedCategory &&
                            p.subcategory === sub,
                        ).length
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'border-golden bg-golden/20 text-royal-blue'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-royal-blue/40 hover:text-royal-blue'
                      }`}
                    >
                      <span>{sub}</span>
                      <span className="text-[10px] font-bold opacity-75">
                        ({subCount})
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product, index) => (
                  <ProductCard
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
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-light-grey text-royal-blue">
                  <Search className="h-6 w-6 text-golden-dark" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-royal-blue">
                  No Footwear Found
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  We couldn&apos;t find any products matching your current
                  search or filters. Try adjusting your criteria.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-golden hover:text-royal-blue"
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
