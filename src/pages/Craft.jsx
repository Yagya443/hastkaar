import { motion } from 'framer-motion';
import Page from '../components/Page.jsx';
import { steps } from '../content.js';
import ImageReveal from '../components/ImageReveal.jsx';

export default function Craft() {
  return (
    <Page
      title="The craft"
      intro="Everything at Hastkaar passes through human hands, from yarn to finished cloth."
    >
      <section className="wrap steps">
        <ol>
          {steps.map(([title, text], i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
            >
              <span className="num">{i + 1}</span>
              <div>
                <h2 className="h3">{title}</h2>
                <p>{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <ImageReveal>
          <div
            className="photo-block tall"
            role="img"
            aria-label="Placeholder for a photograph of the weaver"
          >
            <span>Photo of Bharat at the loom</span>
          </div>
        </ImageReveal>
      </section>
      <section className="wrap story">
        <h2 className="h2">The weaver's story</h2>
        <p>
          A few paragraphs from Bharat about how he started, who taught him and what he cares about
          in the work will go here.
        </p>
      </section>
    </Page>
  );
}
