import { useState } from 'react'
import { NavLink, useOutlet, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollToTop } from './ScrollToTop'
import { MotionLink } from './MotionLink'
import { burgundyDeep } from '../theme'
import { brand, labels, pageContainer } from '../content/site'
import { easeOut } from '../motion/variants'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/categories', label: 'Categories' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact us' },
]

function navClass({ isActive }) {
  return `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-[#722F37]/12 text-[#722F37]'
      : 'text-[#2B2B2B]/65 hover:bg-[#722F37]/10 hover:text-[#2B2B2B]'
  }`
}

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const outlet = useOutlet()
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#2B2B2B] antialiased">
      <ScrollToTop />
      <motion.header
        className="sticky top-0 z-50 border-b border-[#722F37]/12 bg-white/90 shadow-[0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: easeOut }}
      >
        <div className={`flex items-center justify-between gap-4 py-4 md:py-5 ${pageContainer}`}>
          <MotionLink
            to="/"
            className="group flex shrink-0 items-baseline gap-0.5"
            onClick={() => setMenuOpen(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <span className="font-display text-xl font-semibold tracking-tight text-[#2B2B2B] md:text-2xl">Uni</span>
            <span className="font-display text-xl font-semibold tracking-tight text-[#722F37] md:text-2xl">Greek</span>
          </MotionLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} className={navClass} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <MotionLink
              to="/contact"
              className="hidden rounded-full bg-[#722F37] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#722F37]/25 md:inline-flex"
              whileHover={{ scale: 1.03, boxShadow: '0 12px 28px -8px rgba(114,47,55,0.45)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              {labels.requestQuote}
            </MotionLink>
            <motion.button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#722F37]/20 bg-white text-[#2B2B2B] md:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
              whileTap={{ scale: 0.94 }}
            >
              <span className="sr-only">Menu</span>
              <motion.svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ rotate: menuOpen ? 90 : 0 }}
                transition={{ duration: 0.25 }}
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </motion.svg>
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen ? (
            <motion.div
              key="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: easeOut }}
              className="overflow-hidden border-t border-[#722F37]/12 bg-white md:hidden"
            >
              <motion.nav
                className={`flex flex-col gap-1 py-4 ${pageContainer}`}
                aria-label="Mobile"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
                }}
              >
                {navLinks.map(({ to, label }) => (
                  <motion.div
                    key={to}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: easeOut } },
                    }}
                  >
                    <NavLink
                      to={to}
                      end={to === '/'}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-3 text-base font-medium ${
                          isActive ? 'bg-[#722F37]/12 text-[#722F37]' : 'text-[#2B2B2B]/80 hover:bg-[#722F37]/8'
                        }`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: easeOut } },
                  }}
                >
                  <NavLink
                    to="/contact"
                    className="mt-2 block rounded-full bg-[#722F37] px-4 py-3 text-center text-sm font-semibold text-white"
                    onClick={() => setMenuOpen(false)}
                  >
                    {labels.requestQuote}
                  </NavLink>
                </motion.div>
              </motion.nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.36, ease: easeOut }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="border-t border-white/10 py-12 text-sm text-white/65" style={{ backgroundColor: burgundyDeep }}>
        <motion.div
          className={`grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] ${pageContainer}`}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
            }}
          >
            <p className="font-display text-lg font-semibold text-white">UniGreek</p>
            <p className="mt-2 max-w-sm text-white/70">{brand.shortDescription}</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Explore</p>
            <ul className="mt-3 space-y-2">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/80 transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Business</p>
            <p className="mt-3 text-white/70">
              Greek life programs · Wholesale & private label · Documented specs & sampling
            </p>
            <NavLink
              to="/contact"
              className="mt-4 inline-flex rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Get in touch
            </NavLink>
          </motion.div>
        </motion.div>
        <div className={`mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center ${pageContainer}`}>
          <p className="text-white/55">© 2026 UniGreek. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
