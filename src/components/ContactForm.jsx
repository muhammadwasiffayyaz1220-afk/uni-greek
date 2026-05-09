import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../motion/variants'

export function ContactForm({ className = '' }) {
  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-[#722F37]/12 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(61,17,23,0.25)] md:p-8 ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-30px' }}
    >
      <motion.div variants={staggerItem} className="border-b border-[#722F37]/10 pb-5">
        <h3 className="font-display text-lg font-semibold text-[#2B2B2B] md:text-xl">Inquiry form</h3>
        <p className="mt-2 text-sm text-[#2B2B2B]/65">
          Connect <code className="rounded bg-[#F9F5F6] px-1 text-[0.7rem] text-[#722F37]">onSubmit</code> to
          your email or backend when you go live.
        </p>
      </motion.div>

      <fieldset className="mt-8 grid gap-5 border-0 p-0">
        <legend className="sr-only">Your organization</legend>
        <motion.div variants={staggerItem} className="grid gap-2">
          <label
            htmlFor="contact-company"
            className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55"
          >
            Company <span className="font-normal normal-case text-[#722F37]">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Your company or chapter name"
            className="rounded-xl border border-[#722F37]/20 bg-[#F9F5F6]/50 px-4 py-3 text-sm text-[#2B2B2B] outline-none transition placeholder:text-[#2B2B2B]/35 focus:border-[#722F37] focus:bg-white focus:ring-2 focus:ring-[#722F37]/20"
          />
        </motion.div>
        <motion.div variants={staggerItem} className="grid gap-2">
          <label
            htmlFor="contact-name"
            className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="First and last"
            className="rounded-xl border border-[#722F37]/20 bg-[#F9F5F6]/50 px-4 py-3 text-sm text-[#2B2B2B] outline-none transition placeholder:text-[#2B2B2B]/35 focus:border-[#722F37] focus:bg-white focus:ring-2 focus:ring-[#722F37]/20"
          />
        </motion.div>
        <motion.div variants={staggerItem} className="grid gap-2">
          <label
            htmlFor="contact-email"
            className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55"
          >
            Work email <span className="font-normal normal-case text-[#722F37]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            className="rounded-xl border border-[#722F37]/20 bg-[#F9F5F6]/50 px-4 py-3 text-sm text-[#2B2B2B] outline-none transition placeholder:text-[#2B2B2B]/35 focus:border-[#722F37] focus:bg-white focus:ring-2 focus:ring-[#722F37]/20"
          />
        </motion.div>
      </fieldset>

      <div className="my-8 h-px bg-[#722F37]/10" aria-hidden />

      <fieldset className="grid gap-5 border-0 p-0">
        <legend className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/50">
          Project scope
        </legend>
        <motion.div variants={staggerItem} className="grid gap-2">
          <label
            htmlFor="contact-qty"
            className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55"
          >
            Expected quantity
          </label>
          <input
            id="contact-qty"
            name="quantity"
            type="text"
            placeholder="e.g. 500 pieces / month (capacity up to 2,500)"
            className="rounded-xl border border-[#722F37]/20 bg-[#F9F5F6]/50 px-4 py-3 text-sm text-[#2B2B2B] outline-none transition placeholder:text-[#2B2B2B]/35 focus:border-[#722F37] focus:bg-white focus:ring-2 focus:ring-[#722F37]/20"
          />
        </motion.div>
        <motion.div variants={staggerItem} className="grid gap-2">
          <label
            htmlFor="contact-details"
            className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55"
          >
            Project details
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={5}
            placeholder="Styles, decoration, hard deadline, delivery regions, approvals needed…"
            className="min-h-[8rem] resize-y rounded-xl border border-[#722F37]/20 bg-[#F9F5F6]/50 px-4 py-3 text-sm text-[#2B2B2B] outline-none transition placeholder:text-[#2B2B2B]/35 focus:border-[#722F37] focus:bg-white focus:ring-2 focus:ring-[#722F37]/20"
          />
        </motion.div>
      </fieldset>

      <motion.div variants={staggerItem} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <motion.button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#722F37] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#722F37]/25 sm:w-auto"
          whileHover={{ scale: 1.02, boxShadow: '0 14px 32px -10px rgba(114,47,55,0.45)' }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          Send inquiry
        </motion.button>
      </motion.div>
    </motion.form>
  )
}
