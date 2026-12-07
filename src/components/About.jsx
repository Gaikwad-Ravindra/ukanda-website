import { ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const focusAreas=['Customized software','Electronic hardware','Industrial automation','Specialized testing','Process monitoring','Product traceability']

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <div className="about-visual">
          <img className="about-image" src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85" alt="Engineering professional working with technical equipment" loading="lazy"/>
          <div className="about-image-tag"><span className="tag-symbol">U.</span><span><strong>Built around your requirements</strong><small>Engineering that fits your application</small></span></div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="About UKANDA" title="Engineering solutions built around your requirements"/>
          <p className="about-description">UKANDA develops customized engineering solutions across software, electronics, automation and testing. We work on application-specific systems that help businesses manage processes, monitor operations, perform product and equipment testing, and maintain traceability. Our solutions are designed around the actual requirements of each application.</p>
          <div className="focus-list">{focusAreas.map(area => <div key={area}><Check size={16}/>{area}</div>)}</div>
          <a className="text-link" href="#solutions">Explore what we do <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  )
}
