import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Heart, ShoppingBag, Star } from 'lucide-react'
import useCart from '../../hooks/useCart'
import useWishlist from '../../hooks/useWishlist'
import { formatCurrency } from '../../utils/formatCurrency'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const [added, setAdded] = useState(false)

  const wishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, product.defaultSize || 'US 9', 1)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.28) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-golden/50 hover:shadow-xl hover:shadow-royal-blue/10"
    >
      {/* Product Image Area */}
      <div className="relative aspect-square overflow-hidden bg-light-grey">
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

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide shadow-sm ${
              product.badge === 'Best Seller'
                ? 'bg-golden text-royal-blue'
                : product.badge === 'New'
                  ? 'bg-royal-blue text-white'
                  : 'bg-white text-royal-blue'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition-all duration-200 ${
            wishlisted
              ? 'bg-royal-blue text-golden'
              : 'bg-white/90 text-royal-blue hover:bg-royal-blue hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-golden' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
            {product.categoryLabel}
          </span>
          <div className="flex items-center gap-1 text-xs font-semibold text-dark-black">
            <Star className="h-3.5 w-3.5 fill-golden text-golden" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="font-normal text-gray-400">
              ({product.reviews})
            </span>
          </div>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-2 font-display text-lg font-semibold leading-snug text-royal-blue transition-colors hover:text-golden-dark"
        >
          {product.name}
        </Link>

        {/* Price + Action */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-dark-black">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-royal-blue text-white hover:bg-golden hover:text-royal-blue'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
