import { motion } from 'framer-motion'
import { MotionLink } from '../components/MotionLink'
import { burgundy, burgundyDeep, tint } from '../theme'
import { labels, categoryPageHowTo, pageContainer } from '../content/site'
import { TrustRibbon } from '../components/TrustRibbon'
import { easeOut, staggerContainer, staggerItem } from '../motion/variants'

/**
 * Categories — grouped for scanning (chunking), anchors for wayfinding,
 * consistent trust ribbon with About, explicit CTAs per card.
 */

const jumpLinks = [
  { href: '#wearables', label: 'Wearables' },
  { href: '#events-kits', label: 'Events & kits' },
  { href: '#wholesale', label: 'Wholesale' },
]

const categoryGroups = [
  {
    id: 'wearables',
    title: 'Wearables',
    description: 'Day-to-day and weather-ready pieces—built for decoration consistency across reorders.',
    items: [
      {
        slug: 'chapter-essentials',
        title: 'Chapter essentials',
        desc: 'Hoodies, crewnecks, tees, and polos for daily wear, recruitment, and chapter meetings.',
        tags: ['Cotton blends', 'Fleece', 'Performance'],
      },
      {
        slug: 'outerwear',
        title: 'Outerwear',
        desc: 'Varsity jackets, windbreakers, and parkas for campus weather and photo-ready moments.',
        tags: ['Layering', 'Patches', 'Chenille'],
      },
      {
        slug: 'athletic',
        title: 'Athletic & intramural',
        desc: 'Performance tees, shorts, and warm-ups for teams, tournaments, and philanthropy runs.',
        tags: ['Moisture-wick', 'Mesh', 'Sublimation'],
      },
      {
        slug: 'headwear',
        title: 'Headwear & accessories',
        desc: 'Caps, beanies, totes, and socks—strong for bundles, gift sets, and add-ons.',
        tags: ['3D puff', 'Flat stitch', 'Woven'],
      },
    ],
  },
  {
    id: 'events-kits',
    title: 'Events & kits',
    description: 'Higher-touch programs where timelines and approvals matter as much as the garment.',
    items: [
      {
        slug: 'event-gala',
        title: 'Event & gala',
        desc: 'Elevated pieces for founders day, formals, and alumni weekends—with premium trims.',
        tags: ['Embroidery', 'Twill', 'Woven labels'],
      },
      {
        slug: 'rush-kits',
        title: 'Rush & recruitment kits',
        desc: 'Coordinated kits with consistent decoration, packaging, and predictable size curves.',
        tags: ['Kitting', 'Poly-bag', 'Hang tags'],
      },
      {
        slug: 'limited-drops',
        title: 'Limited drops',
        desc: 'Short-run capsules with controlled inventory and launch-ready schedules.',
        tags: ['Pre-sales', 'Allocations', 'Exclusives'],
      },
    ],
  },
  {
    id: 'wholesale',
    title: 'Wholesale & private label',
    description: 'For accounts that need documentation, trims, and repeatability at scale.',
    items: [
      {
        slug: 'private-label',
        title: 'Private label programs',
        desc: 'Custom neck labels, retail-inspired trims, and structured specs for resellers and distributors.',
        tags: ['Compliance', 'Barcodes', 'Master packs'],
      },
    ],
  },
]

function FadeIn({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

const groupGridClass = {
  wearables: 'mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4',
  'events-kits': 'mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
  wholesale: 'mt-10 grid max-w-2xl gap-5',
}

export default function Categories() {
  return (
    <main className="bg-white text-[#2B2B2B]">
      {/* Hero */}
      <header
        className="text-white"
        style={{
          background: `linear-gradient(165deg, ${burgundyDeep} 0%, ${burgundy} 100%)`,
        }}
      >
        <div className={`${pageContainer} py-16 md:py-20 lg:py-24`}>
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
          >
            Product categories
          </motion.p>
          <motion.h1
            className="font-display mt-4 max-w-[22ch] text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-balance md:max-w-3xl md:text-4xl lg:text-[2.75rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: easeOut }}
          >
            Catalog structure that matches how Greek buyers brief a factory
          </motion.h1>
          <motion.p
            className="mt-6 max-w-[52ch] text-base leading-relaxed text-white/76 md:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: easeOut }}
          >
            Jump to the cluster that fits your program, then request a quote with styles, quantities, and
            decoration intent. Every line is built for written specs and sampling before bulk.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: easeOut }}
          >
            <MotionLink
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#722F37] shadow-lg shadow-black/15 sm:min-h-0"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.requestQuote}
            </MotionLink>
            <MotionLink
              to="/faqs"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white sm:min-h-0"
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.faqs}
            </MotionLink>
          </motion.div>
        </div>
      </header>

      <TrustRibbon />

      {/* Wayfinding */}
      <nav className="border-b border-[#ece8ea] bg-white py-3.5" aria-label="Category groups">
        <div className={`flex flex-wrap items-center gap-2 text-sm ${pageContainer}`}>
          <span className="font-medium text-[#2B2B2B]">Jump to</span>
          <span className="hidden text-[#2B2B2B]/30 sm:inline" aria-hidden>
            ·
          </span>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            {jumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-transparent bg-[#F9F5F6] px-3 py-1.5 text-[#722F37] transition hover:border-[#722F37]/20 hover:bg-[#722F37]/8"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* How to use this page — reduces uncertainty (UX micro-copy) */}
      <section className="border-b border-[#ece8ea] bg-white py-8 md:py-10" aria-labelledby="categories-how-heading">
        <div className={pageContainer}>
          <h2 id="categories-how-heading" className="sr-only">
            How to use this page
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {categoryPageHowTo.map((row) => (
              <li key={row.num} className="flex gap-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#722F37] text-sm font-bold text-white"
                  aria-hidden
                >
                  {row.num}
                </span>
                <div>
                  <p className="font-semibold text-[#2B2B2B]">{row.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#2B2B2B]/70">{row.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Grouped catalog */}
      {categoryGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className="scroll-mt-24 py-14 md:py-20"
          style={{ backgroundColor: group.id === 'events-kits' ? tint : 'white' }}
          aria-labelledby={`heading-${group.id}`}
        >
          <div className={pageContainer}>
            <FadeIn>
              <h2 id={`heading-${group.id}`} className="font-display text-2xl font-semibold text-[#2B2B2B] md:text-3xl">
                {group.title}
              </h2>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#2B2B2B]/72 md:text-base">
                {group.description}
              </p>
            </FadeIn>

            <motion.div
              className={groupGridClass[group.id]}
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
            >
              {group.items.map((item) => (
                <motion.article
                  key={item.slug}
                  id={item.slug}
                  variants={staggerItem}
                  className="flex flex-col rounded-xl border border-[#722F37]/12 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h3 className="font-display text-lg font-semibold text-[#2B2B2B] md:text-xl">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#2B2B2B]/78">{item.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2" aria-label="Decoration and materials">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#722F37]/15 bg-[#F9F5F6] px-2.5 py-0.5 text-[11px] font-medium text-[#722F37]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <MotionLink
                    to="/contact"
                    className="mt-5 inline-flex min-h-10 w-full items-center justify-center rounded-full border-2 border-[#722F37] bg-[#722F37] px-4 py-2.5 text-center text-sm font-semibold text-white sm:w-auto"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {labels.requestQuote}
                  </MotionLink>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      <section className="border-t border-[#ece8ea] bg-[#F9F5F6] py-14 md:py-20" aria-labelledby="categories-cta-heading">
        <div className="mx-auto w-[92%] max-w-2xl text-center">
          <h2 id="categories-cta-heading" className="font-display text-xl font-semibold text-[#2B2B2B] md:text-2xl">
            Not sure which line fits your program?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/70">
            Describe your audience, event dates, and budget band—we’ll recommend categories and
            decoration paths that fit.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <MotionLink
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#722F37] px-8 py-3 text-sm font-semibold text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.requestQuote}
            </MotionLink>
            <MotionLink
              to="/about"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#722F37]/25 bg-white px-8 py-3 text-sm font-semibold text-[#722F37]"
              whileHover={{ backgroundColor: 'rgba(114,47,55,0.06)' }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.aboutUs}
            </MotionLink>
          </div>
        </div>
      </section>
    </main>
  )
}
