import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { solutions } from '../data/solutions.js'
import SectionHeading from './SectionHeading.jsx'

export default function Solutions({ className = '' }) {
  return (
    <section className={`section solutions-section${className ? ` ${className}` : ''}`} id="solutions">
      <div className="container">
        <div className="solutions-intro"><SectionHeading eyebrow="What we do" title="Solutions for real-world engineering challenges" description="Purpose-built software, electronics and testing systems, shaped around the way your operation works."/></div>
        <div className="solution-grid">{solutions.map(({number,slug,title,description,includes,icon:Icon}) => (
          <motion.article
            className="solution-card"
            key={number}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <div className="solution-card-top"><span className="solution-icon"><Icon size={21}/></span><span className="solution-number">{number}</span></div>
            <h3>{title}</h3><p>{description}</p><div className="solution-includes">{includes}</div>
            <a className="solution-link" href={`/products/${slug}`}>Learn more <ArrowRight size={15}/></a>
          </motion.article>
        ))}</div>
      </div>
    </section>
  )
}
