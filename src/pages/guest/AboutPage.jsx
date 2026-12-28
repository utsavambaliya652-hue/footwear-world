import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Tag,
  Target,
  Truck,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionHeading from '../../components/common/SectionHeading'
import { CATEGORIES } from '../../data/homeData'
import { ROUTES } from '../../routes/routePaths'

const STATS = [
  { value: '2018', label: 'Year Founded' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '180+', label: 'Curated Styles' },
  { value: '4.9/5', label: 'Average Rating' },
]

const WHY_CHOOSE_PILLARS = [
  {
    id: 'craft',
    icon: Award,
    title: 'Crafted To Last',
    description:
      'Full-grain leathers, breathable knits, and reinforced stitching inspected pair by pair for durability and refined finish.',
  },
  {
    id: 'value',
    icon: Tag,
    title: 'Transparent Value',
    description:
      'By partnering directly with skilled workshops, we deliver boutique-grade footwear without inflated luxury retail markups.',
  },
  {
    id: 'comfort',
    icon: ShieldCheck,
    title: 'Comfort-First Fit',
    description:
      'Ergonomic arch support, cushioned memory insoles, and flexible outsoles engineered to carry you effortlessly from morning to night.',
  },
  {
    id: 'service',
    icon: Truck,
    title: 'Seamless Delivery & Care',
    description:
      'Fast tracked shipping, complimentary delivery over ₹99, and stress-free 30-day exchanges so every pair fits just right.',
  },
]

const CORE_VALUES = [
  {
    icon: Compass,
    title: 'Timeless Design',
    description:
      'Clean silhouettes in versatile hues that outlast fleeting seasonal trends.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First',
    description:
      'Dedicated sizing advice, responsive support, and effortless returns on every order.',
  },
  {
    icon: Sparkles,
    title: 'Responsible Craft',
    description:
      'Long-wearing materials and mindful small-batch production that respects makers and wearers.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      <Navbar />

      <main className="flex-1">
        {/* Page Header Banner */}
        <section className="relative overflow-hidden bg-royal-blue text-white">
          <img
            src="/images/banners/offer-season.jpg"
            alt="Footwear World craftsmanship banner"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-royal-blue-dark/95 via-royal-blue/88 to-royal-blue/70" />

          <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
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
                <Link to={ROUTES.HOME} className="transition-colors hover:text-golden">
                  Home
                </Link>
                <span>/</span>
                <span className="text-golden">About Us</span>
              </nav>

              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-golden/40 bg-royal-blue-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-golden backdrop-blur-sm">
                Our Story
              </p>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Walk With <span className="text-golden">Confidence</span> &amp; Craft
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                At Footwear World, every stitch, sole, and silhouette is built
                around one promise — delivering elevated style and dependable
                comfort for every step of your journey.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 1: Company Introduction */}
        <section id="introduction" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Visual Collage */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-light-grey shadow-md">
                    <img
                      src="/images/categories/mens.jpg"
                      alt="Handcrafted men's leather oxfords and loafers"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                  <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-light-grey shadow-md">
                    <img
                      src="/images/categories/womens.jpg"
                      alt="Elegant women's cream and gold strap heels"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating Accent Badge */}
                <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-golden/40 bg-royal-blue px-5 py-3.5 text-white shadow-lg sm:absolute sm:-bottom-5 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-golden text-royal-blue">
                    <Award className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-lg font-bold text-golden">
                      7+ Years
                    </p>
                    <p className="text-[11px] font-medium text-white/80">
                      Of Footwear Excellence
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Editorial Story */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
              >
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-golden-dark">
                  <span className="h-px w-6 bg-golden" />
                  Company Introduction
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-royal-blue sm:text-4xl">
                  Thoughtfully Designed Footwear For Modern Lives
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  Founded in 2018 with a passion for classic shoemaking and modern
                  comfort, <strong className="font-semibold text-royal-blue">FOOTWEAR WORLD</strong>{' '}
                  began as a curated online destination for people who refused to
                  choose between looking sharp and feeling comfortable all day.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  Today, we bring together tailored leather dress shoes, agile knit
                  runners, durable kids sneakers, and artisanal warm-weather sandals
                  — all thoughtfully selected and quality-checked so every member of
                  your family can step out with lasting confidence.
                </p>

                {/* Metrics Strip */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-gray-200/80 bg-light-grey p-4 text-center"
                    >
                      <p className="font-display text-2xl font-bold text-royal-blue">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-gray-600">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2 & 3: Our Mission & Our Vision */}
        <section id="mission-vision" className="bg-light-grey py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Purpose & Direction"
              title="Our Mission & Vision"
              subtitle="Every collection we release is guided by the standards we uphold today and the future we are stepping toward."
              align="center"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Our Mission */}
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="group rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-golden/60 hover:shadow-xl hover:shadow-royal-blue/10 sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-blue text-golden transition-transform duration-300 group-hover:scale-105">
                  <Target className="h-7 w-7" strokeWidth={2} />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-golden-dark">
                  What Drives Us
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-royal-blue sm:text-3xl">
                  Our Mission
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  To make premium, thoughtfully engineered footwear accessible to
                  every household — uniting enduring craftsmanship, ergonomic
                  comfort, and transparent pricing with a seamless online shopping
                  experience from discovery to doorstep.
                </p>
              </motion.article>

              {/* Our Vision */}
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group rounded-3xl border border-royal-blue bg-royal-blue p-8 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-royal-blue/20 sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-golden text-royal-blue transition-transform duration-300 group-hover:scale-105">
                  <Eye className="h-7 w-7" strokeWidth={2} />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-golden">
                  Where We Are Going
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Our Vision
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  To become the most trusted global destination for everyday and
                  occasion footwear — recognized for timeless design, long-wearing
                  materials, responsible sourcing, and genuine care for every
                  customer who steps into our shoes.
                </p>
              </motion.article>
            </div>

            {/* Subtle Core Values Row */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CORE_VALUES.map((value, idx) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-white p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-grey text-royal-blue">
                      <Icon className="h-5 w-5 text-golden-dark" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-royal-blue">
                        {value.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Why Choose Footwear World */}
        <section id="why-footwear-world" className="bg-royal-blue py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Distinction"
              title="Why Choose Footwear World"
              subtitle="Four promises behind every pair we box, ship, and stand by."
              align="center"
              dark
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-golden/50 hover:bg-white/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-golden/15 text-golden transition-colors duration-300 group-hover:bg-golden group-hover:text-royal-blue">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {pillar.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: Our Footwear Collection */}
        <section id="collection" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Signature Range"
              title="Our Footwear Collection"
              subtitle="Explore four thoughtfully curated categories crafted for men, women, kids, and relaxed warm-weather wear."
              actionLabel="Shop All Products"
              actionTo={ROUTES.PRODUCTS}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <Link
                    to={category.to}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-light-grey shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-golden/60 hover:shadow-xl hover:shadow-royal-blue/10"
                  >
                    <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-light-grey">
                      <img
                        src={category.image}
                        alt={category.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-royal-blue shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:bg-royal-blue group-hover:text-golden">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between bg-white p-4 xl:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="min-w-0 truncate whitespace-nowrap font-display text-base font-bold leading-snug text-royal-blue transition-colors group-hover:text-golden-dark xl:text-[18px]">
                          {category.title}
                        </h3>
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-light-grey px-2.5 py-0.5 text-[11px] font-semibold text-royal-blue">
                          {category.itemCount} styles
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-xs text-gray-500">
                        {category.subtitle}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Closing CTA Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-golden/35 bg-light-grey p-8 sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-royal-blue sm:text-3xl">
                  Ready to find your next favorite pair?
                </h3>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  Browse our latest arrivals or reach out to our team for sizing guidance.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  to={ROUTES.PRODUCTS}
                  className="group inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-golden hover:text-royal-blue"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className="inline-flex items-center gap-2 rounded-full border border-royal-blue/25 bg-white px-6 py-3 text-sm font-semibold text-royal-blue transition-colors hover:border-golden hover:text-golden-dark"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
