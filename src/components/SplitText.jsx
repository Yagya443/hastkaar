import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function SplitText({ text, as = 'h2', className, delay = 0, onView = false }) {
  const still = useReducedMotion()
  const Tag = motion[as]

  if (still) {
    const Plain = as
    return <Plain className={className}>{text}</Plain>
  }

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }
  const word = {
    hidden: { y: '110%' },
    show: { y: 0, transition: { duration: 0.85, ease: [0.22, 0.61, 0.36, 1] } },
  }
  const trigger = onView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } }
    : { initial: 'hidden', animate: 'show' }

  return (
    <Tag className={className} variants={container} {...trigger}>
      {text.split(' ').map((w, i, all) => (
        <Fragment key={i}>
          <span className="word-mask">
            <motion.span className="word" variants={word}>{w}</motion.span>
          </span>
          {i < all.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}