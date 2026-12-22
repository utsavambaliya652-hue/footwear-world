import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  align = 'left',
  dark = false,
}) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-10 flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between text-left'
      }`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <p
            className={`mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
              dark ? 'text-golden' : 'text-golden-dark'
            }`}
          >
            <span className="h-px w-6 bg-golden" />
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${
            dark ? 'text-white' : 'text-royal-blue'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
              dark ? 'text-white/75' : 'text-gray-600'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionTo && !isCentered && (
        <Link
          to={actionTo}
          className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition-colors ${
            dark
              ? 'text-golden hover:text-golden-light'
              : 'text-royal-blue hover:text-golden-dark'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </motion.div>
  )
}
