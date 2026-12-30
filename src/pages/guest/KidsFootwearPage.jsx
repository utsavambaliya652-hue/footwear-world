import CategoryShowcaseLayout from '../../components/product/CategoryShowcaseLayout'
import { KIDS_PRODUCTS, KIDS_SUBCATEGORIES } from '../../data/categoryCatalog'

const KIDS_PRICE_OPTIONS = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-1300', label: 'Under ₹1,300' },
  { value: '1300-1600', label: '₹1,300 – ₹1,600' },
  { value: 'over-1600', label: 'Over ₹1,600' },
]

const matchKidsPrice = (price, range) => {
  if (range === 'under-1300') return price < 1300
  if (range === '1300-1600') return price >= 1300 && price <= 1600
  if (range === 'over-1600') return price > 1600
  return true
}

export default function KidsFootwearPage() {
  return (
    <CategoryShowcaseLayout
      title="Kids Footwear"
      accentWord="Footwear"
      eyebrow="Junior Collection"
      subtitle="Playful, durable, and ultra-cushioned shoes for boys, girls, school uniforms, active sneakers, and sunny-day sandals."
      bannerImage="/images/categories/sd.jpg"
      subcategories={KIDS_SUBCATEGORIES}
      products={KIDS_PRODUCTS}
      priceOptions={KIDS_PRICE_OPTIONS}
      priceMatcher={matchKidsPrice}
    />
  )
}

