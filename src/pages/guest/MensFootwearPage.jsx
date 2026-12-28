import CategoryShowcaseLayout from '../../components/product/CategoryShowcaseLayout'
import { MENS_PRODUCTS, MENS_SUBCATEGORIES } from '../../data/categoryCatalog'

export default function MensFootwearPage() {
  return (
    <CategoryShowcaseLayout
      title="Men's Footwear"
      accentWord="Footwear"
      eyebrow="Gentlemen's Edit"
      subtitle="Refined formal oxfords, everyday casuals, heritage loafers, statement sneakers, and rugged boots crafted for lasting comfort."
      bannerImage="/images/categories/mens.jpg"
      subcategories={MENS_SUBCATEGORIES}
      products={MENS_PRODUCTS}
    />
  )
}
