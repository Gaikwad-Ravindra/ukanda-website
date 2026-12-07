import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'motion/react'

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-pattern" aria-hidden="true"/>
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot"/>Engineering for what comes next</div>
          <h1>Smart Software,<br/>Hardware &amp;<br/><span>Automation Solutions</span></h1>
          <p>At UKANDA, we design and develop customized software, electronic hardware, automation systems and testing solutions to meet specific industrial and manufacturing requirements. Our focus is on practical engineering, reliable testing, process visibility and traceability.</p>
          <p className="hero-supporting">Built around the actual requirements of your application.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#solutions">Explore our solutions <ArrowRight size={17}/></a>
            <a className="button button-outline" href="#contact">Contact us <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-points"><span><Check size={15}/>Application-specific</span><span><Check size={15}/>Built around your process</span></div>
          <a className="hero-scroll" href="#about"><span>Discover UKANDA</span><ArrowDown size={15}/></a>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-frame">
            <img className="hero-image" src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=90" alt="Industrial engineering and manufacturing environment" fetchPriority="high"/>
            <div className="hero-image-shade"/>
            <div className="hero-image-caption"><span className="caption-mark"/><div><strong>Engineered around your application</strong><span>Software · Electronics · Automation</span></div><ArrowUpRight size={19}/></div>
          </div>
          <div className="hero-note"><span className="hero-note-icon"><Check size={18}/></span><span><strong>Made for your process</strong><small>Purpose-built engineering solutions</small></span></div>
          <div className="hero-accent hero-accent-blue" aria-hidden="true"/><div className="hero-accent hero-accent-green" aria-hidden="true"/>
        </motion.div>
      </div>
    </section>
  )
}
