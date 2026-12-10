import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import ImageReveal from '../components/ImageReveal.jsx'
import { products } from '../content.js'

export default function Collections() {
  return (
    <Page title="Collections" intro="Pieces woven on the loom. Every one can be made to your size, colour and quantity.">
      <section className="wrap products">
        {products.map((p, i) => (
          <motion.article key={p.name} className={`product p${i}`}>
            <ImageReveal className="product-img" delay={i * 0.08}>
              <div className="photo-block" style={{ aspectRatio: p.ratio }}>
                {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <span>Photo of {p.name.toLowerCase()}</span>}
              </div>
            </ImageReveal>
            <h2 className="h3">{p.name}</h2>
            <p>{p.note}</p>
            <Link className="textlink" to="/custom-orders">Ask about {p.name.toLowerCase()}</Link>
          </motion.article>
        ))}
      </section>
    </Page>
  )
}