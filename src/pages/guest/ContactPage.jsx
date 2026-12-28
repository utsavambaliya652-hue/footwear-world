import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  // Sparkles,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { isNonEmpty } from '../../utils/validators'
import { ROUTES } from '../../routes/routePaths'

const CONTACT_CARDS = [
  {
    id: 'address',
    icon: MapPin,
    title: 'Visit Our Showroom',
    primary: '420 Regent Avenue, Fashion District',
    secondary: 'New York, NY 10018',
    href: null,
  },
  {
    id: 'phone',
    icon: Phone,
    title: 'Call Us',
    primary: '+1 (212) 555-0194',
    secondary: 'Dedicated sizing & order support',
    href: 'tel:+12125550194',
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Email Us',
    primary: 'support@footwearworld.com',
    secondary: 'Replies within 24 business hours',
    href: 'mailto:support@footwearworld.com',
  },
  {
    id: 'hours',
    icon: Clock,
    title: 'Business Hours',
    primary: 'Mon – Sat: 9:00 AM – 8:00 PM',
    secondary: 'Sunday: 11:00 AM – 6:00 PM',
    href: null,
  },
]

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

function YoutubeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'Instagram', handle: '@footwearworld', icon: InstagramIcon, href: 'https://instagram.com' },
  { label: 'Facebook', handle: 'Footwear World', icon: FacebookIcon, href: 'https://facebook.com' },
  { label: 'Twitter', handle: '@footwearworld', icon: TwitterIcon, href: 'https://twitter.com' },
  { label: 'YouTube', handle: 'Footwear World TV', icon: YoutubeIcon, href: 'https://youtube.com' },
]

// Replace with your business WhatsApp number (country code + number, digits only)
const BUSINESS_WHATSAPP_NUMBER = '919876543210'

const INITIAL_FORM = {
  name: '',
  whatsapp: '',
  phone: '',
  subject: 'General Inquiry',
  message: '',
}

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!isNonEmpty(formData.name)) {
      nextErrors.name = 'Please enter your full name.'
    }
    const whatsappDigits = formData.whatsapp.replace(/\D/g, '')
    if (!isNonEmpty(formData.whatsapp) || whatsappDigits.length < 10 || whatsappDigits.length > 15) {
      nextErrors.whatsapp = 'Please enter a valid WhatsApp number (10–15 digits).'
    }
    if (!isNonEmpty(formData.message) || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})

    const whatsappMessage = [
      'Hello Footwear World! I would like to get in touch:',
      '',
      `Customer Name: ${formData.name.trim()}`,
      `WhatsApp Number: ${formData.whatsapp.trim()}`,
      `Phone Number: ${formData.phone.trim() || 'Not provided'}`,
      `Subject: ${formData.subject}`,
      `Customer Message: ${formData.message.trim()}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleSendAnother = () => {
    setFormData(INITIAL_FORM)
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="relative overflow-hidden bg-royal-blue text-white">
          <img
            src="/images/banners/offer-sandals.jpg"
            alt="Contact Footwear World"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-royal-blue-dark/95 via-royal-blue/90 to-royal-blue/75" />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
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
                <span className="text-golden">Contact Us</span>
              </nav>

              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-golden/40 bg-royal-blue-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-golden backdrop-blur-sm">
                {/* <Sparkles className="h-3.5 w-3.5" /> */}
                We&apos;re Here To Help
              </p>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Get In <span className="text-golden">Touch</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Have a question about sizing, order tracking, returns, or our
                latest footwear releases? Reach out to our team — we&apos;d love
                to hear from you.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="relative z-10 -mt-10 pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CONTACT_CARDS.map((card, idx) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-golden/60 hover:shadow-xl hover:shadow-royal-blue/10"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-blue text-golden">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-royal-blue">
                      {card.title}
                    </h2>
                    {card.href ? (
                      <a
                        href={card.href}
                        className="mt-1.5 block text-sm font-semibold text-dark-black transition-colors hover:text-golden-dark"
                      >
                        {card.primary}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm font-semibold text-dark-black">
                        {card.primary}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-gray-500">{card.secondary}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form + Showroom & Social Sidebar */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
              {/* Form Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-gray-200/80 bg-white p-7 shadow-sm sm:p-10 lg:col-span-3"
              >
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-golden-dark">
                  <span className="h-px w-6 bg-golden" />
                  Send A Message
                </p>
                <h2 className="font-display text-2xl font-bold text-royal-blue sm:text-3xl">
                  Contact Form
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Fill out the form below and a Footwear World specialist will
                  respond promptly.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-royal-blue">
                      Opening WhatsApp!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                      Thank you, <strong>{formData.name}</strong>. Your message
                      regarding <strong>{formData.subject}</strong> has been
                      prepared for WhatsApp ({formData.whatsapp}).
                    </p>
                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-golden hover:text-royal-blue"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full rounded-xl border bg-light-grey px-4 py-3 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.name
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="whatsapp"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          WhatsApp Number *
                        </label>
                        <input
                          id="whatsapp"
                          name="whatsapp"
                          type="tel"
                          value={formData.whatsapp}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full rounded-xl border bg-light-grey px-4 py-3 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.whatsapp
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                        {errors.whatsapp && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full rounded-xl border border-gray-200 bg-light-grey px-4 py-3 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:border-royal-blue focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full cursor-pointer rounded-xl border border-gray-200 bg-light-grey px-4 py-3 text-sm text-dark-black transition-colors focus:border-royal-blue focus:bg-white focus:outline-none"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Sizing & Fit Help">Sizing &amp; Fit Help</option>
                          <option value="Order Status">Order Status</option>
                          <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
                          <option value="Wholesale & Partnerships">Wholesale &amp; Partnerships</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can assist you..."
                        className={`w-full resize-y rounded-xl border bg-light-grey px-4 py-3 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.message
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-gray-200 focus:border-royal-blue'
                          }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-golden hover:text-royal-blue sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Right Column: Social Links & Showroom Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col gap-6 lg:col-span-2"
              >
                {/* Social Media Card */}
                <div className="rounded-3xl bg-royal-blue p-7 text-white shadow-md sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-golden">
                    Stay Connected
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Follow Footwear World
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    Be the first to see limited releases, styling notes, and
                    exclusive seasonal offers.
                  </p>

                  <div className="mt-6 space-y-3">
                    {SOCIAL_LINKS.map((social) => {
                      const Icon = social.icon
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition-all duration-200 hover:border-golden/60 hover:bg-white/10"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-golden/15 text-golden transition-colors group-hover:bg-golden group-hover:text-royal-blue">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {social.label}
                            </p>
                            <p className="text-xs text-white/65">
                              {social.handle}
                            </p>
                          </div>
                        </a>
                      )
                    })}
                  </div>
                </div>

                {/* Showroom Location Preview Card */}
                <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm">
                  <div className="relative h-44 bg-royal-blue-dark">
                    <img
                      src="/images/banners/offer-season.jpg"
                      alt="Footwear World New York flagship store"
                      className="h-full w-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-blue-dark/90 via-royal-blue-dark/30 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3 text-white">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-golden text-royal-blue shadow-md">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-base font-bold">
                          Flagship Showroom
                        </p>
                        <p className="text-xs text-white/80">
                          420 Regent Avenue, New York, NY 10018
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs leading-relaxed text-gray-600">
                      Experience our full collection in person with complimentary
                      sizing consultations and same-day gift wrapping.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
