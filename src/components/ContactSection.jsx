import { useState } from 'react'
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from 'lucide-react'
import { solutions } from '../data/solutions.js'
import SectionHeading from './SectionHeading.jsx'

const fields = [
  { name: 'fullName', label: 'Full name', placeholder: 'Your name', required: true },
  {
    name: 'email',
    label: 'Email address',
    placeholder: 'you@company.com',
    type: 'email',
    required: true,
  },
  {
    name: 'mobile',
    label: 'Mobile number',
    placeholder: '+91 00000 00000',
    type: 'tel',
    pattern: '[0-9+\\s\\-]{8,20}',
    required: true,
  },
  { name: 'company', label: 'Company name', placeholder: 'Your company (optional)' },
]

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-details">
          <SectionHeading
            eyebrow="Contact UKANDA"
            title="Let’s talk about your requirement"
            description="Tell us what you are looking to build. Our team can discuss a suitable software, hardware, automation or testing solution."
          />
          <div className="contact-company">UKANDA Electronics & Automation</div>
          <div className="contact-detail-list">
            <a href="tel:+918625835583">
              <span className="contact-detail-icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Call us</small>
                <strong>8625835583</strong>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="mailto:ukanda1207@gmail.com">
              <span className="contact-detail-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Email us</small>
                <strong>ukanda1207@gmail.com</strong>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="contact-address">
              <span className="contact-detail-icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Find us</small>
                <strong>
                  Gat No. 478/5, Nanekarwadi, Ram Nagar, Chakan, Tal. Khed,
                  Dist. Pune – 410501, Maharashtra, India.
                </strong>
              </span>
            </div>
          </div>
          <p className="contact-note">
            Based in Chakan, Pune, Maharashtra
          </p>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <div>
              <span className="eyebrow">Start a conversation</span>
              <h3>Tell us about your project</h3>
            </div>
            <span className="form-step">01 <span>/ 01</span></span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {fields.map(({ name, label, placeholder, type = 'text', pattern, required }) => (
                <label className="form-field" key={name}>
                  <span>{label}{required && <span className="required-star"> *</span>}</span>
                  <input
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    autoComplete={
                      name === 'fullName'
                        ? 'name'
                        : name === 'email'
                          ? 'email'
                          : name === 'mobile'
                            ? 'tel'
                            : 'organization'
                    }
                    pattern={pattern}
                    minLength={name === 'fullName' ? 2 : undefined}
                    maxLength={name === 'mobile' ? 20 : undefined}
                    required={required}
                  />
                </label>
              ))}
              <label className="form-field form-field-full">
                <span>Interested solution <span className="required-star">*</span></span>
                <select name="solution" defaultValue="" required>
                  <option value="" disabled>Select a solution</option>
                  {solutions.map((solution) => (
                    <option key={solution.number} value={solution.title}>
                      {solution.title}
                    </option>
                  ))}
                  <option value="Other">Other / not sure yet</option>
                </select>
              </label>
              <label className="form-field form-field-full">
                <span>Message <span className="required-star">*</span></span>
                <textarea
                  name="message"
                  placeholder="A brief description of your requirement..."
                  rows="4"
                  minLength="10"
                  maxLength="1200"
                  required
                />
              </label>
            </div>
            {submitted && (
              <div className="form-success" role="status">
                <Check size={18} aria-hidden="true" />
                Thank you — your message passed demo validation. This form is not connected to a backend.
              </div>
            )}
            <div className="form-submit-row">
              <p>Required fields are marked with <span>*</span></p>
              <button className="button button-primary" type="submit">
                Send enquiry <Send size={15} aria-hidden="true" />
              </button>
            </div>
          </form>
          <p className="form-privacy-note">
            Demo form only. Your information is not transmitted or stored.
          </p>
        </div>
      </div>
    </section>
  )
}
