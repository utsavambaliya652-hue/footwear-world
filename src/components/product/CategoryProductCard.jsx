import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Eye, Heart, ShoppingBag, Star } from 'lucide-react'
import useCart from '../../hooks/useCart'
import useWishlist from '../../hooks/useWishlist'
import { formatCurrency } from '../../utils/formatCurrency'

export default function CategoryProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const [added, setAdded] = useState(false)

  const wishlisted = isInWishlist(product.id)
  const discount =
    product.discountPercent ||
    (product.originalPrice
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0)

  const handleAddToCart = () => {
    addToCart(product, product.defaultSize || product.sizes?.[0] || 'US 9', 1)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D6AD55]/70 hover:shadow-xl hover:shadow-[#192F50]/10"
    >
      {/* Equal Square Image */}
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

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-[#D6AD55] px-2.5 py-1 text-[11px] font-bold text-[#192F50] shadow-sm">
              -{discount}% OFF
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-[#192F50] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition-all duration-200 ${
            wishlisted
              ? 'bg-[#192F50] text-[#D6AD55]'
              : 'bg-white/95 text-[#192F50] hover:bg-[#192F50] hover:text-[#D6AD55]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#D6AD55]' : ''}`} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
            {product.subcategory}
          </span>
          <div className="flex items-center gap-1 text-xs font-semibold text-[#192F50]">
            <Star className="h-3.5 w-3.5 fill-[#D6AD55] text-[#D6AD55]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="font-normal text-gray-400">
              ({product.reviews})
            </span>
          </div>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-2 font-display text-lg font-semibold leading-snug text-[#192F50] transition-colors hover:text-[#B08832]"
        >
          {product.name}
        </Link>

        {/* Color Swatch Preview */}
        {product.colors?.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className="h-3.5 w-3.5 rounded-full border border-gray-300 shadow-inner"
              />
            ))}
          </div>
        )}

        {/* Pricing */}
        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="text-lg font-bold text-[#192F50]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
          {discount > 0 && (
            <span className="text-[11px] font-bold text-emerald-700">
              {discount}% off
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#192F50] text-white hover:bg-[#D6AD55] hover:text-[#192F50]'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#192F50]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#192F50] transition-colors hover:border-[#D6AD55] hover:bg-[#D6AD55]/10"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
