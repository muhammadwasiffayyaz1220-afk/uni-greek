import { motion } from 'framer-motion'
import { MotionLink } from '../components/MotionLink'
import { TrustRibbon } from '../components/TrustRibbon'
import { burgundy, burgundyDeep } from '../theme'
import { productionSteps, labels, pageContainer } from '../content/site'
import { easeOut, staggerContainer, staggerItem } from '../motion/variants'

/**
 * About page — structured for B2B scanning (clear H1→H2 hierarchy, short paragraphs,
 * bullets, trust metrics early, section anchors). Motion kept subtle for focus, not decoration.
 */

const jumpLinks = [
  { href: '#mission', label: 'Mission' },
  { href: '#who-we-serve', label: 'Who we serve' },
  { href: '#approach', label: 'Our approach' },
  { href: '#values', label: 'Values' },
]

const audiences = [
  {
    title: 'Chapters & student orgs',
    bullets: [
      'Recruitment and essentials with decoration that matches the mockups you showed the chapter',
      'Event merch with an approval trail advisors and treasurers can follow',
    ],
  },
  {
    title: 'Wholesale & resellers',
    bullets: [
      'Specs and reorders that match—documented colors, fabrics, and thread refs',
      'Pack-out, labeling, and paperwork suited to multi-stop B2B fulfillment',
    ],
  },
  {
    title: 'Events & limited runs',
    bullets: [
      'Founders day, homecoming, and galas with realistic timelines',
      'Short runs without sacrificing sampling or QC checkpoints',
    ],
  },
]

const values = [
  {
    title: 'Repeatability',
    text: 'Colors, fabrics, and thread references are documented so the next order matches the last.',
  },
  {
    title: 'Clarity',
    text: 'Milestones and decisions live in spec—not only in messages that get lost.',
  },
  {
    title: 'Respect for the brand',
    text: 'Greek letters and crests are handled with the care your organization shows in public.',
  },
]

function FadeIn({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.45, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <main className="bg-white text-[#2B2B2B]">
      {/* Hero — single message, no competing panels (reduces cognitive load) */}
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
            About UniGreek
          </motion.p>
          <motion.h1
            className="font-display mt-4 text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-balance md:text-4xl lg:text-[2.75rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: easeOut }}
          >
            Greek apparel manufacturing for teams that need answers—not guesswork
          </motion.h1>
          <motion.p
            className="mt-6 max-w-[52ch] text-base leading-relaxed text-white/78 md:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: easeOut }}
          >
            We work with fraternities, sororities, and wholesale buyers who need sampling discipline,
            written specs, and timelines that stand up in committee—not just in chat.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: easeOut }}
          >
            <MotionLink
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#722F37] sm:min-h-0"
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
            <MotionLink
              to="/faqs"
              className="inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white/90 underline decoration-white/40 underline-offset-4 sm:min-h-0"
              whileHover={{ textDecorationColor: 'rgba(255,255,255,0.8)' }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.faqs}
            </MotionLink>
          </motion.div>
        </div>
      </header>

      {/* Trust ribbon — early factual anchors (B2B “trust layer” pattern) */}
      <TrustRibbon />

      {/* In-page navigation — anchor links (avoids stacking under global sticky header) */}
      <nav className="border-b border-[#ece8ea] bg-white py-3.5" aria-label="On this page">
        <div className={`flex flex-wrap items-center gap-2 text-sm ${pageContainer}`}>
          <span className="font-medium text-[#2B2B2B]">On this page</span>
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

      {/* Mission — short blocks, outcome-oriented */}
      <section id="mission" className="scroll-mt-24 py-16 md:py-20" aria-labelledby="about-mission-heading">
        <div className="mx-auto w-[92%] max-w-3xl">
          <FadeIn>
            <h2 id="about-mission-heading" className="font-display text-2xl font-semibold text-[#2B2B2B] md:text-3xl">
              Why UniGreek exists
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2B2B2B]/80">
              Too many apparel programs still depend on informal updates and unclear approvals. We
              built our process so buyers get{' '}
              <strong className="font-semibold text-[#2B2B2B]">documentation and dates they can stand behind</strong>
              —whether you’re a chapter officer or a wholesale account manager.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#2B2B2B]/80">
              That means sampling before bulk, specs that survive reorders, and communication that
              fits how real committees and finance teams work.
            </p>
            <ul className="mt-8 space-y-3 border-l-2 border-[#722F37] pl-5">
              <li className="text-sm leading-relaxed text-[#2B2B2B]/78">
                <span className="font-semibold text-[#2B2B2B]">For procurement:</span> fewer surprises,
                clearer handoffs.
              </li>
              <li className="text-sm leading-relaxed text-[#2B2B2B]/78">
                <span className="font-semibold text-[#2B2B2B]">For chapters:</span> merch that matches what
                you approved.
              </li>
              <li className="text-sm leading-relaxed text-[#2B2B2B]/78">
                <span className="font-semibold text-[#2B2B2B]">For partners:</span> repeatable programs, not
                one-off gambles.
              </li>
            </ul>
            <figure className="mt-10 rounded-xl border border-[#722F37]/12 bg-[#F9F5F6] p-6">
              <blockquote className="font-display text-base font-medium italic leading-relaxed text-[#2B2B2B]/88 md:text-lg">
                “If leadership can’t see the process, they can’t approve the budget. We make the process
                visible.”
              </blockquote>
            </figure>
          </FadeIn>
        </div>
      </section>

      {/* Who we serve — scannable cards with bullets (executives skim) */}
      <section
        id="who-we-serve"
        className="scroll-mt-24 bg-[#F9F5F6] py-16 md:py-20"
        aria-labelledby="about-audience-heading"
      >
        <div className={pageContainer}>
          <FadeIn>
            <h2 id="about-audience-heading" className="font-display text-2xl font-semibold text-[#2B2B2B] md:text-3xl">
              Who we work with
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#2B2B2B]/70 md:text-base">
              Same manufacturing standards—tailored to how each buyer actually purchases.
            </p>
          </FadeIn>
          <motion.ul
            className="mt-10 grid gap-5 md:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {audiences.map((a) => (
              <motion.li
                key={a.title}
                variants={staggerItem}
                className="rounded-xl border border-[#722F37]/12 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-[#2B2B2B]">{a.title}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#2B2B2B]/75 marker:text-[#722F37]">
                  {a.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Approach — linear process reduces anxiety about “how this works” */}
      <section id="approach" className="scroll-mt-24 py-16 md:py-20" aria-labelledby="about-approach-heading">
        <div className={pageContainer}>
          <FadeIn>
            <h2 id="about-approach-heading" className="font-display text-2xl font-semibold text-[#2B2B2B] md:text-3xl">
              How we work with you
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm text-[#2B2B2B]/70 md:text-base">
              Same four stages as the Home page—shown here with a bit more detail for buyers who want the full
              picture.
            </p>
          </FadeIn>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {productionSteps.map((item, i) => (
              <motion.li
                key={item.id}
                className="relative pl-14"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: easeOut }}
              >
                <span
                  className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#722F37] text-xs font-bold text-white"
                  aria-hidden
                >
                  {item.id}
                </span>
                <h3 className="font-display text-base font-semibold text-[#2B2B2B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2B2B2B]/75">{item.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values — plain language tied to client outcomes */}
      <section id="values" className="scroll-mt-24 bg-[#F9F5F6] py-16 md:py-20" aria-labelledby="about-values-heading">
        <div className={pageContainer}>
          <FadeIn>
            <h2 id="about-values-heading" className="font-display text-2xl font-semibold text-[#2B2B2B] md:text-3xl">
              What we optimize for
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm text-[#2B2B2B]/70 md:text-base">
              Values only matter if they show up in how we run orders. Here’s how ours translate for you.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-[#722F37]/10 bg-white p-6">
                  <h3 className="font-display text-lg font-semibold text-[#2B2B2B]">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/75">{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Closing — one primary action */}
      <section className="py-16 md:py-20" aria-labelledby="about-cta-heading">
        <div className="mx-auto w-[92%] max-w-2xl rounded-2xl border border-[#722F37]/12 bg-[#F9F5F6] px-6 py-10 text-center shadow-sm md:px-10 md:py-12">
          <h2 id="about-cta-heading" className="font-display text-xl font-semibold text-[#2B2B2B] md:text-2xl">
            Ready to talk through your program?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/70">
            Send quantities, dates, and decoration goals—we’ll come back with next steps and a realistic
            timeline.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <MotionLink
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#722F37] px-8 py-3 text-sm font-semibold text-white sm:min-w-[10rem]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.requestQuote}
            </MotionLink>
            <MotionLink
              to="/faqs"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#722F37]/25 bg-white px-8 py-3 text-sm font-semibold text-[#722F37] sm:min-w-[10rem]"
              whileHover={{ backgroundColor: 'rgba(114,47,55,0.06)' }}
              whileTap={{ scale: 0.98 }}
            >
              {labels.readFaqs}
            </MotionLink>
          </div>
        </div>
      </section>
    </main>
  )
}
