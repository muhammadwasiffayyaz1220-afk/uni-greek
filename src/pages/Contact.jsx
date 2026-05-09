import { motion } from 'framer-motion'
import { ContactForm } from '../components/ContactForm'
import { MotionLink } from '../components/MotionLink'
import { TrustRibbon } from '../components/TrustRibbon'
import { burgundy, burgundyDeep } from '../theme'
import { inquiryChecklist, inquirySidebarNote, labels, pageContainer } from '../content/site'
import { easeOut, heroChild, heroOrchestra, staggerContainer, staggerItem } from '../motion/variants'

export default function Contact() {
  return (
    <main className="bg-white text-[#2B2B2B]">
      <header
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(165deg, ${burgundyDeep} 0%, ${burgundy} 100%)`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className={`relative py-14 md:py-16 lg:py-20 ${pageContainer}`}>
          <motion.div variants={heroOrchestra} initial="hidden" animate="show">
            <motion.p
              variants={heroChild}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70"
            >
              Contact
            </motion.p>
            <motion.h1
              variants={heroChild}
              className="font-display mt-4 max-w-2xl text-[1.75rem] font-semibold leading-tight tracking-tight text-balance md:text-4xl"
            >
              Request a quote
            </motion.h1>
            <motion.p
              variants={heroChild}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/78 md:text-lg"
            >
              Send organization, quantities, timeline, and decoration notes. We’ll reply with next steps.
            </motion.p>
            <motion.div
              variants={heroChild}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <a
                href="#contact-form"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#722F37] sm:min-h-0"
              >
                {labels.goToForm}
              </a>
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

      <section
        className="border-b border-[#ece8ea] bg-[#F9F5F6] py-12 md:py-16"
        aria-labelledby="contact-form-heading"
      >
        <div className={pageContainer}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:items-start">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
            >
              <motion.div variants={staggerItem}>
                <h2 id="contact-form-heading" className="font-display text-xl font-semibold text-[#2B2B2B] md:text-2xl">
                  Before you send
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#2B2B2B]/72">{inquirySidebarNote}</p>
              </motion.div>

              <motion.div variants={staggerItem} className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/50">
                  Include
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {inquiryChecklist.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#722F37]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#2B2B2B]/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                id="direct-contact"
                variants={staggerItem}
                className="mt-8 scroll-mt-28 space-y-4"
              >
                <h3 className="text-sm font-semibold text-[#2B2B2B]">Email &amp; hours</h3>
                <a
                  href="mailto:sales@unigreek.example"
                  className="block rounded-xl border border-[#722F37]/12 bg-white p-4 text-sm shadow-sm transition hover:border-[#722F37]/25"
                >
                  <span className="font-medium text-[#2B2B2B]">sales@unigreek.example</span>
                  <span className="mt-1 block text-[#2B2B2B]/55">Replace with your live address</span>
                </a>
                <p className="text-sm text-[#2B2B2B]/75">Monday–Friday · 9:00–18:00 (your timezone)</p>
              </motion.div>

              <motion.div variants={staggerItem} className="mt-8 flex flex-wrap gap-2">
                <MotionLink
                  to="/about"
                  className="rounded-full border border-[#722F37]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#722F37] hover:bg-[#722F37]/8"
                  whileTap={{ scale: 0.98 }}
                >
                  {labels.aboutUs}
                </MotionLink>
                <MotionLink
                  to="/faqs"
                  className="rounded-full border border-[#722F37]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#722F37] hover:bg-[#722F37]/8"
                  whileTap={{ scale: 0.98 }}
                >
                  {labels.faqs}
                </MotionLink>
              </motion.div>
            </motion.div>

            <motion.div
              id="contact-form"
              className="scroll-mt-28"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: easeOut }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
