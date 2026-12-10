import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThreadDivider from '../components/ThreadDivider.jsx'
import IkatPanel from '../components/IkatPanel.jsx'
import SplitText from '../components/SplitText.jsx'
import ImageReveal from '../components/ImageReveal.jsx'
import { dyes } from '../content.js'

const enter = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] } },
}
const after = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.9 } } }

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <SplitText as="h1" text="Cloth woven by hand, coloured from the dye pot." delay={0.1} />
          <motion.div variants={after} initial="hidden" animate="show">
            <motion.p variants={enter} className="lede">
              Handloom textiles from Bharat Jain's looms. Ask for a single piece, a custom design or a bulk order.
            </motion.p>
            <motion.div variants={enter} className="actions">
              <Link className="btn solid" to="/contact">Send an enquiry</Link>
              <Link className="btn" to="/collections">See the collection</Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero-art">
          <ImageReveal delay={0.4}>
            <IkatPanel />
          </ImageReveal>
          <motion.p
            className="caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            Pattern drawing. Photographs of our weaves go here.
          </motion.p>
        </div>
      </section>

      <div className="wrap"><ThreadDivider /></div>

      <section className="wrap dyes">
        <div className="dyes-copy">
          <SplitText as="h2" className="h2" text="Four colours, from the dye pot" onView />
          <p>Indigo, madder, turmeric and charcoal run through the cloth. Each has an older name used on the loom.</p>
        </div>
        <ul className="swatches">
          {dyes.map((d, i) => (
            <motion.li
              key={d.name}
              className="swatch"
              initial={{ opacity: 0, y: 28, rotate: d.tilt - 7 }}
              whileInView={{ opacity: 1, y: 0, rotate: d.tilt }}
              whileHover={{ rotate: 0, y: -6 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.14, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <span className="chip" style={{ background: d.color }} />
              <span className="swatch-name">{d.name} / <em>{d.local}</em></span>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="wrap craft">
        <ImageReveal>
          <div className="photo-block" role="img" aria-label="Placeholder for a photograph of the loom">
            <span>Photo of the loom at work</span>
          </div>
        </ImageReveal>
        <div className="craft-copy">
          <SplitText as="h2" className="h2" text="Made slowly, on the loom" onView />
          <p>Yarn is chosen, dyed, set up on the loom and woven by hand. A short account of how Hastkaar works, in Bharat's own words, will sit here.</p>
          <Link className="btn" to="/craft">Read about the craft</Link>
        </div>
      </section>

      <section className="enquiry">
        <div className="wrap enquiry-in">
          <SplitText as="h2" className="h2" text="Looking for something made to order?" onView />
          <p>Tell us what you need, how many pieces, and by when.</p>
          <Link className="btn on-dark" to="/custom-orders">Custom and bulk orders</Link>
        </div>
      </section>
    </>
  )
}