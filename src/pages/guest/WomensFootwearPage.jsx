import CategoryShowcaseLayout from '../../components/product/CategoryShowcaseLayout'
import { WOMENS_PRODUCTS, WOMENS_SUBCATEGORIES } from '../../data/categoryCatalog'

export default function WomensFootwearPage() {
  return (
    <CategoryShowcaseLayout
      title="Women's Footwear"
      accentWord="Footwear"
      eyebrow="Signature Edit"
      subtitle="Graceful high heels, cushioned flats, pastel court sneakers, artisanal sandals, and sleek boots curated for every occasion."
      bannerImage="/images/categories/womens.jpg"
      subcategories={WOMENS_SUBCATEGORIES}
      products={WOMENS_PRODUCTS}
    />
  )
}
