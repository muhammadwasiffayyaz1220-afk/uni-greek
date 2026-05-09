import { motion } from 'framer-motion'
import { easeOut } from '../motion/variants'

export function Reveal({ children, className, delay = 0, y = 24, once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-72px 0px -8% 0px' }}
      transition={{ duration: 0.55, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}
