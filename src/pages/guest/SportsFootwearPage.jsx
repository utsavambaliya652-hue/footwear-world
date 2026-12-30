import CategoryShowcaseLayout from '../../components/product/CategoryShowcaseLayout'
import { SPORTS_PRODUCTS, SPORTS_SUBCATEGORIES } from '../../data/categoryCatalog'

export default function SportsFootwearPage() {
  return (
    <CategoryShowcaseLayout
      title="Sports Footwear"
      accentWord="Footwear"
      eyebrow="Performance Lab"
      subtitle="Engineered running shoes, stable gym trainers, plush walking knits, cross-training silhouettes, and all-terrain outdoor grip."
      bannerImage="/images/categories/sports.jpg"
      subcategories={SPORTS_SUBCATEGORIES}
      products={SPORTS_PRODUCTS}
    />
  )
}
