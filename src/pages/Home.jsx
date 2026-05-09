import { motion } from 'framer-motion'
import { MotionLink } from '../components/MotionLink'
import { Reveal } from '../components/Reveal'
import { burgundy, burgundyDeep, tint, white } from '../theme'
import {
  trustMetrics,
  leadTimeNote,
  pageContainer,
  labels,
  valuePillars,
  homeCategoryTeasers,
  productionSteps,
  getProgramSnapshotRows,
} from '../content/site'
import { easeOut, heroChild, heroOrchestra, staggerContainer, staggerItem } from '../motion/variants'

export default function Home() {
  return (
    <main className="bg-white text-[#2B2B2B]">
      <section
        className="relative overflow-hidden py-16 text-white md:py-24 lg:py-28"
        style={{
          background: `linear-gradient(145deg, ${burgundyDeep} 0%, ${burgundy} 55%, #5a1f28 100%)`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#722F37]/40 blur-3xl md:right-0 md:top-0"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `linear-gradient(${white} 1px, transparent 1px), linear-gradient(90deg, ${white} 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />

        <div className={`relative grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14 ${pageContainer}`}>
          <motion.div variants={heroOrchestra} initial="hidden" animate="show">
            <motion.p
              variants={heroChild}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85"
            >
              B2B Greek apparel manufacturing
            </motion.p>
            <motion.h1
              variants={heroChild}
              className="font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance md:text-5xl lg:text-[3.25rem]"
            >
              Greek apparel manufacturing built for approvals, reorders, and real timelines
            </motion.h1>
            <motion.p variants={heroChild} className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              UniGreek partners with chapters, campus retailers, and distributors who need the same things
              serious apparel programs need: clear specs, disciplined sampling, and bulk production that
              matches what was signed off—not what was guessed in a thread.
            </motion.p>

            <motion.div variants={heroChild} className="mt-8 flex flex-wrap gap-3">
              <MotionLink
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#722F37] shadow-lg shadow-black/15"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              >
                {labels.requestQuote}
              </MotionLink>
              <MotionLink
                to="/categories"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white"
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              >
                {labels.browseCategories}
              </MotionLink>
              <MotionLink
                to="/faqs"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white/90 underline decoration-white/40 underline-offset-4"
                whileHover={{ textDecorationColor: 'rgba(255,255,255,0.85)' }}
                whileTap={{ scale: 0.98 }}
              >
                {labels.faqs}
              </MotionLink>
            </motion.div>

            <motion.dl
              variants={heroChild}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-8"
            >
              {trustMetrics.map((m) => (
                <div key={m.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/60">{m.label}</dt>
                  <dd className="mt-1 font-display text-base font-semibold leading-snug text-white md:text-lg">
                    {m.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
            <motion.p
              variants={heroChild}
              className="mt-3 max-w-lg text-[11px] leading-relaxed text-white/55 md:text-xs"
            >
              {leadTimeNote}
            </motion.p>
          </motion.div>

          <motion.aside
            className="relative"
            initial={{ opacity: 0, x: 28, rotate: 0.2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: easeOut }}
          >
            <motion.div
              className="rounded-2xl border border-white/25 bg-white/10 p-6 shadow-2xl shadow-black/25 backdrop-blur-sm md:p-8"
              whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.35)' }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">Program snapshot</p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-white">What procurement asks first</h2>
              <ul className="mt-6 divide-y divide-white/15 text-sm">
                {getProgramSnapshotRows().map((row, i) => (
                  <motion.li
                    key={row.label}
                    className="flex flex-col gap-0.5 py-3 first:pt-0"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.07, duration: 0.4, ease: easeOut }}
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/55">{row.label}</span>
                    <span className="text-white">{row.value}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      <section className="relative py-20 md:py-28" style={{ backgroundColor: tint }}>
        <div className={pageContainer}>
          <Reveal>
            <div className="flex max-w-2xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F37]">Categories</p>
                <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#2B2B2B] md:text-4xl">
                  Three ways Greek buyers usually start
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#2B2B2B]/72 md:text-base">
                  Each group on the Categories page maps to a real buying scenario—so you are not hunting through
                  one long, mixed list.
                </p>
              </div>
              <MotionLink
                to="/categories"
                className="shrink-0 rounded-full border border-[#722F37]/20 bg-white px-4 py-2 text-sm font-semibold text-[#722F37] shadow-sm transition hover:bg-[#722F37]/8"
                whileHover={{ x: 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                {labels.browseCategories} →
              </MotionLink>
            </div>
          </Reveal>

          <motion.div
            className="mt-12 grid gap-5 md:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {homeCategoryTeasers.map((card) => (
              <motion.article
                key={card.title}
                variants={staggerItem}
                className="group relative overflow-hidden rounded-2xl border border-[#722F37]/15 bg-white p-6 shadow-sm"
                whileHover={{ y: -6, boxShadow: '0 20px 40px -18px rgba(114,47,55,0.18)' }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <motion.div
                  className="absolute left-0 top-0 h-1 w-full bg-[#722F37]"
                  initial={{ scaleX: 0.35, opacity: 0.75 }}
                  whileHover={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                  style={{ originX: 0 }}
                />
                <h3 className="font-display text-xl font-semibold text-[#2B2B2B]">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/78">{card.body}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-y border-[#ece8ea] bg-white py-20 md:py-24">
        <div className={pageContainer}>
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F37]">Why teams work with us</p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#2B2B2B] md:text-4xl">
                The same priorities B2B apparel buyers use to de-risk programs
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#2B2B2B]/72 md:text-base">
                In contract manufacturing, most delays come from unclear specs—not from sewing. We bias toward
                documentation and approval gates so leadership sees a plan, not a promise.
              </p>
            </div>
          </Reveal>
          <motion.ul
            className="mt-12 grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
          >
            {valuePillars.map((p) => (
              <motion.li
                key={p.title}
                variants={staggerItem}
                className="rounded-2xl border border-[#722F37]/10 bg-[#F9F5F6] p-6 md:p-7"
              >
                <h3 className="font-display text-lg font-semibold text-[#2B2B2B]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/76">{p.body}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className={pageContainer}>
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F37]">How we work</p>
                <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#2B2B2B] md:text-4xl">
                  A path from brief to delivery—easy to share internally
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#2B2B2B]/70 md:text-right md:text-base">
                Approvals, production checkpoints, and pack-out are structured so treasurers and advisors get
                updates they can forward without translation.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div
              className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-[#722F37]/35 to-transparent lg:block"
              aria-hidden
            />
            {productionSteps.map((step, i) => (
              <motion.article
                key={step.id}
                className="relative rounded-2xl border border-[#722F37]/15 bg-white p-6 shadow-[0_1px_0_rgba(43,43,43,0.04)]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: easeOut }}
                whileHover={{ borderColor: 'rgba(114,47,55,0.35)', y: -3 }}
              >
                <span className="relative z-10 mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#722F37]/12 font-display text-sm font-bold text-[#722F37] ring-4 ring-white">
                  {step.id}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#2B2B2B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2B2B2B]/75">{step.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-16 text-white md:py-20"
        style={{
          background: `linear-gradient(160deg, ${burgundyDeep} 0%, ${burgundy} 100%)`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className={`relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center ${pageContainer}`}>
          <Reveal className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">Ready for numbers you can take to committee?</h2>
            <p className="mt-3 text-white/75">
              Send scope, quantities, decoration goals, and in-hands dates—we’ll reply with pricing bands,
              assumptions, and a timeline tied to approvals.
            </p>
          </Reveal>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12, ease: easeOut }}
          >
            <MotionLink
              to="/contact"
              className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#722F37] shadow-lg shadow-black/20"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.requestQuote}
            </MotionLink>
            <MotionLink
              to="/about"
              className="inline-flex rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white"
              whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.08)' }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.aboutUs}
            </MotionLink>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
