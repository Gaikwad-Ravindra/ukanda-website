import {
  Activity,
  CircuitBoard,
  ClipboardCheck,
  Factory,
  ScanLine,
  SlidersHorizontal,
} from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const strengths = [
  {
    title: 'Application-specific development',
    description: 'Solutions shaped around your application and actual process requirements.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Customized software & hardware',
    description: 'Software and electronic hardware designed to work together where needed.',
    icon: CircuitBoard,
  },
  {
    title: 'Industrial automation',
    description: 'Automation systems to support process control, monitoring, and consistency.',
    icon: Factory,
  },
  {
    title: 'Specialized testing solutions',
    description: 'Purpose-built test support for BMS, harnesses, products, and equipment.',
    icon: ClipboardCheck,
  },
  {
    title: 'Process monitoring',
    description: 'Equipment status, faults, alerts, and reporting in view of your team.',
    icon: Activity,
  },
  {
    title: 'Product traceability',
    description: 'Material movement and history records for better inventory visibility.',
    icon: ScanLine,
  },
]

export default function WhyChooseUs({ className = '' }) {
  return (
    <section className={`section why-section${className ? ` ${className}` : ''}`}>
      <div className="container why-layout">
        <div className="why-intro">
          <SectionHeading
            eyebrow="Why UKANDA"
            title="Customized engineering. Practical solutions."
            description="We bring software, electronics, automation, and specialized testing together around the needs of your application."
          />
          <a className="button button-primary" href="#contact">
            Tell us what you need
          </a>
        </div>
        <div className="why-list">
          {strengths.map(({ title, description, icon: Icon }, index) => (
            <article className="why-item" key={title}>
              <span className="why-item-icon">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="why-item-number">{String(index + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
