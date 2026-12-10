import { motion } from 'framer-motion'
import ThreadDivider from './ThreadDivider.jsx'
import SplitText from './SplitText.jsx'

export default function Page({ title, intro, children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <section className="wrap page-head">
        <SplitText as="h1" className="h1" text={title} />
        {intro && <p className="lede">{intro}</p>}
      </section>
      <div className="wrap"><ThreadDivider /></div>
      {children}
    </motion.div>
  )
}