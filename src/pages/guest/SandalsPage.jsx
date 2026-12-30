import CategoryShowcaseLayout from '../../components/product/CategoryShowcaseLayout'
import { SANDALS_PRODUCTS, SANDALS_SUBCATEGORIES } from '../../data/categoryCatalog'

const SANDALS_PRICE_OPTIONS = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-1500', label: 'Under ₹1,500' },
  { value: '1500-2500', label: '₹1,500 – ₹2,500' },
  { value: 'over-2500', label: 'Over ₹2,500' },
]

const matchSandalsPrice = (price, range) => {
  if (range === 'under-1500') return price < 1500
  if (range === '1500-2500') return price >= 1500 && price <= 2500
  if (range === 'over-2500') return price > 2500
  return true
}

export default function SandalsPage() {
  return (
    <CategoryShowcaseLayout
      title="Sandals"
      accentWord="Sandals"
      eyebrow="Artisanal Comfort"
      subtitle="Handcrafted leather slides, contoured cork classics, easy kids buckles, everyday casuals, and occasion-ready premium sandals."
      bannerImage="/images/categories/sandals.jpg"
      subcategories={SANDALS_SUBCATEGORIES}
      products={SANDALS_PRODUCTS}
      priceOptions={SANDALS_PRICE_OPTIONS}
      priceMatcher={matchSandalsPrice}
    />
  )
}
