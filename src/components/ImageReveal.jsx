import { motion, useReducedMotion } from 'framer-motion'

export default function ImageReveal({ children, className = '', delay = 0 }) {
  const still = useReducedMotion()
  if (still) return <div className={`reveal-img ${className}`}>{children}</div>

  const view = { once: true, margin: '-60px' }
  return (
    <motion.div
      className={`reveal-img ${className}`}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={view}
      transition={{ duration: 1.1, delay, ease: [0.77, 0, 0.175, 1] }}
    >
      <motion.div
        className="reveal-inner"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={view}
        transition={{ duration: 1.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}