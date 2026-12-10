import { motion, useReducedMotion } from 'framer-motion'

const build = (flip) => {
  let d = 'M0 8'
  for (let i = 0; i < 60; i++) {
    const x = i * 20
    d += ` Q ${x + 5} ${flip ? 15 : 1} ${x + 10} 8 Q ${x + 15} ${flip ? 1 : 15} ${x + 20} 8`
  }
  return d
}

export default function ThreadDivider({ drawOnView = true }) {
  const still = useReducedMotion()
  const anim = still
    ? { initial: { pathLength: 1 } }
    : drawOnView
    ? { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, margin: '-60px' } }
    : { initial: { pathLength: 0 }, animate: { pathLength: 1 } }

  return (
    <svg className="thread" viewBox="0 0 1200 16" preserveAspectRatio="none" aria-hidden="true">
      <motion.path d={build(false)} fill="none" stroke="var(--indigo)" strokeWidth="1.4" {...anim} transition={{ duration: 2, ease: 'easeInOut' }} />
      <motion.path d={build(true)} fill="none" stroke="var(--madder)" strokeWidth="1.4" {...anim} transition={{ duration: 2, ease: 'easeInOut', delay: 0.2 }} />
    </svg>
  )
}
