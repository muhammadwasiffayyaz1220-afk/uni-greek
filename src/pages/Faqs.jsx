import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MotionLink } from '../components/MotionLink'
import { burgundy, burgundyDeep, tint } from '../theme'
import { labels, pageContainer } from '../content/site'
import { TrustRibbon } from '../components/TrustRibbon'
import { easeOut, heroChild, heroOrchestra, staggerContainer, staggerItem } from '../motion/variants'

const faqs = [
  {
    q: 'What does “7 business days” mean for bulk orders?',
    a: 'Bulk lead time counts after final artwork approval and any required pre-production sample sign-off. Sampling, transit, and inbound materials can add time before that window starts—share your in-hands date early so we can sequence realistically.',
  },
  {
    q: 'What MOQs do you work with?',
    a: 'Programs often start from as low as 5 pieces. Higher complexity styles, specialty fabrics, or heavy decoration may move effective MOQs—tell us the garment and decoration path and we’ll map what is realistic.',
  },
  {
    q: 'Do you require a tech pack?',
    a: 'A formal tech pack helps, but it is not always required to start. At minimum we need clear construction intent, size scale, color references, logo placement, and labeling or pack-out notes. The more structured the brief, the fewer sampling rounds you typically need.',
  },
  {
    q: 'How do sampling and approvals work?',
    a: 'We usually begin with digital mockups, then pre-production samples when the program warrants it. Bulk cutting and decoration proceed after written approval of the scope that production will follow.',
  },
  {
    q: 'Can you match colors and fabrics across reorders?',
    a: 'Yes—when you give Pantone or in-hand references, we document dyelots, fabric mills where applicable, and thread colors. For sensitive brand colors, physical approvals before bulk are strongly recommended.',
  },
  {
    q: 'Do you support private labeling and retail-style trims?',
    a: 'Neck labels, hem tags, hang tags, poly-bagging, and kitting are supported when defined up front and approved during sampling. Anything compliance-related (e.g., fiber content, country of origin) should be listed in your brief.',
  },
  {
    q: 'How do you handle organization marks and artwork?',
    a: 'We produce using artwork you are authorized to supply—typically organization-approved vector files and placement notes. If your national office or licensor requires vendor approval, build that timeline into your project plan.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes. We support global B2B dispatch with commercial documentation. Share destination import requirements early so labeling, carton marks, and packing match what clears cleanly.',
  },
  {
    q: 'What if something arrives wrong?',
    a: 'Report discrepancies with photos and carton references quickly. We address legitimate defects and mis-ships against the approved spec—another reason approvals are captured in writing before bulk.',
  },
]

function FaqCard({ item, index, isOpen, onToggle }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <article
      className={`relative overflow-hidden rounded-3xl border bg-white transition-colors ${
        isOpen
          ? 'border-[#722F37]/35 shadow-xl shadow-[#722F37]/12 ring-1 ring-[#722F37]/10'
          : 'border-[#722F37]/10 shadow-md shadow-[#2B2B2B]/04 hover:border-[#722F37]/20'
      }`}
    >
      <motion.div
        className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-[#722F37]"
        initial={false}
        animate={{ scaleY: isOpen ? 1 : 0.2, opacity: isOpen ? 1 : 0.4 }}
        transition={{ duration: 0.35, ease: easeOut }}
        style={{ originY: 0 }}
      />

      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start gap-4 px-5 py-5 text-left sm:gap-5 sm:px-7 sm:py-6"
        aria-expanded={isOpen}
      >
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-bold tracking-tight transition-colors sm:h-12 sm:w-12 ${
            isOpen ? 'bg-[#722F37] text-white' : 'bg-[#722F37]/10 text-[#722F37]'
          }`}
          aria-hidden
        >
          {num}
        </span>

        <span className="min-w-0 flex-1 pt-0.5">
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#722F37]/80 sm:text-[11px]">
            Question
          </span>
          <span className="font-display text-base font-semibold leading-snug text-[#2B2B2B] sm:text-lg">
            {item.q}
          </span>
        </span>

        <span
          className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            isOpen
              ? 'border-[#722F37] bg-[#722F37] text-white'
              : 'border-[#722F37]/20 bg-white text-[#722F37]'
          }`}
          aria-hidden
        >
          <motion.svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </motion.svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: easeOut }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#722F37]/10 bg-gradient-to-b from-[#F9F5F6] to-white px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#722F37]/75">Answer</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#2B2B2B]/85 sm:text-[15px]">{item.a}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}

export default function Faqs() {
  const [openId, setOpenId] = useState(0)

  return (
    <main className="bg-white text-[#2B2B2B]">
      <header
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(165deg, ${burgundyDeep} 0%, ${burgundy} 100%)`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className={`relative py-16 md:py-20 lg:py-24 ${pageContainer}`}>
          <motion.div variants={heroOrchestra} initial="hidden" animate="show">
            <motion.p variants={heroChild} className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
              FAQs
            </motion.p>
            <motion.h1
              variants={heroChild}
              className="font-display mt-4 max-w-[22ch] text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-balance md:max-w-3xl md:text-4xl lg:text-[2.75rem]"
            >
              Straight answers for wholesale buyers and chapter leads
            </motion.h1>
            <motion.p variants={heroChild} className="mt-6 max-w-[52ch] text-base leading-relaxed text-white/76 md:text-lg">
              MOQs, lead times, sampling, labeling, and artwork—written for people who need to move decisions
              through committees and procurement.
            </motion.p>
            <motion.div
              variants={heroChild}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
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
                to="/categories"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white sm:min-h-0"
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.98 }}
              >
                {labels.browseCategories}
              </MotionLink>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <TrustRibbon />

      <section className="py-14 md:py-20" style={{ backgroundColor: tint }}>
        <div className="mx-auto w-[92%] max-w-3xl">
          <p
            className="mb-8 text-center text-sm text-[#2B2B2B]/65"
          >
            Each topic is a card—expand one at a time. Your selection highlights in burgundy so scanning is
            faster on long pages.
          </p>

          <motion.div
            className="flex flex-col gap-4 sm:gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {faqs.map((item, index) => (
              <motion.div key={item.q} variants={staggerItem} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                <FaqCard
                  item={item}
                  index={index}
                  isOpen={openId === index}
                  onToggle={() => setOpenId((cur) => (cur === index ? -1 : index))}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className={`mt-12 ${pageContainer}`}>
          <motion.div
            className="mx-auto max-w-lg rounded-2xl border border-[#722F37]/15 bg-white px-6 py-6 text-center shadow-sm md:px-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.45, ease: easeOut }}
          >
            <p className="text-sm font-medium text-[#2B2B2B]">Need a timeline for a dated event?</p>
            <p className="mt-2 text-sm text-[#2B2B2B]/70">
              Send the hard deadline in your first message—we’ll work backward through sampling and production.
            </p>
            <MotionLink
              to="/contact"
              className="mt-4 inline-flex rounded-full bg-[#722F37] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#722F37]/25"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.requestQuote}
            </MotionLink>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
