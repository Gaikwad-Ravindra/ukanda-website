import { ArrowRight, MoveUpRight } from 'lucide-react'

export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="contact-cta-pattern" aria-hidden="true" />
      <div className="container contact-cta-inner">
        <div>
          <span className="eyebrow contact-cta-eyebrow">Let’s build around your process</span>
          <h2>Have a project requirement?</h2>
          <p>
            Contact UKANDA to discuss a customized software, hardware,
            automation or testing solution.
          </p>
        </div>
        <a className="button button-white" href="#contact">
          Discuss your requirement <ArrowRight size={17} aria-hidden="true" />
        </a>
        <span className="contact-cta-mark" aria-hidden="true">
          <MoveUpRight size={43} strokeWidth={1.2} />
        </span>
      </div>
    </section>
  )
}
