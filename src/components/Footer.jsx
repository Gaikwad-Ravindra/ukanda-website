import { useEffect, useState } from 'react'
import { ArrowUpRight, Camera, Network, X } from 'lucide-react'

const productLinks = [
  'Customized software',
  'Customized hardware',
  'Automation & testing',
  'BMS & harness testing',
  'Store & traceability',
]

function PolicyDialog({ policy, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('dialog-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('dialog-open')
    }
  }, [onClose])

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <div
        className="media-dialog policy-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close">
          <X size={21} />
        </button>
        <span className="eyebrow">UKANDA Electronics & Automation</span>
        <h3 id="policy-dialog-title">{policy}</h3>
        <p>
          This page is a presentation-ready placeholder. Company-approved
          {` ${policy.toLowerCase()} `}
          content should be added before publication.
        </p>
      </div>
    </div>
  )
}

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null)
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#home" aria-label="UKANDA home">
              <img src="/images/ukanda-logo.png" alt="UKANDA Electronics & Automation" />
            </a>
            <p>
              Customized software, electronic hardware, industrial automation,
              and testing solutions designed around your application.
            </p>
            <div className="footer-socials" aria-label="Social profiles to be added">
              <span className="social-placeholder" title="LinkedIn profile to be added">
                <Network size={16} aria-hidden="true" />
              </span>
              <span className="social-placeholder" title="Instagram profile to be added">
                <Camera size={16} aria-hidden="true" />
              </span>
              <span className="social-placeholder" title="Social profiles to be added">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <span className="social-placeholder-note">Social profiles to be added</span>
            </div>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">About UKANDA</a>
            <a href="#solutions">Products & solutions</a>
            <a href="#industries">Industries / applications</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact us</a>
          </div>

          <div className="footer-column">
            <h3>What we do</h3>
            {productLinks.map((product) => (
              <a href="#solutions" key={product}>{product}</a>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h3>Get in touch</h3>
            <a href="tel:+918625835583">+91 86258 35583</a>
            <a href="mailto:ukanda1207@gmail.com">ukanda1207@gmail.com</a>
            <p>Gat No. 478/5, Nanekarwadi, Ram Nagar, Chakan, Tal. Khed, Dist. Pune – 410501, Maharashtra, India.</p>
            <a className="footer-contact-link" href="#contact">
              Send an enquiry <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} UKANDA Electronics & Automation. All rights reserved.</span>
          <div>
            <button type="button" onClick={() => setActivePolicy('Privacy Policy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => setActivePolicy('Terms & Conditions')}>
              Terms & Conditions
            </button>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </div>
      {activePolicy && (
        <PolicyDialog policy={activePolicy} onClose={() => setActivePolicy(null)} />
      )}
    </footer>
  )
}
