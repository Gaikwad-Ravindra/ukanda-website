import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', id: 'home' }, { label: 'About', id: 'about' },
  { label: 'Products & Solutions', id: 'solutions' },
  { label: 'Industries / Applications', id: 'industries' },
  { label: 'Projects', id: 'projects' }, { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.15, 0.4] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="UKANDA Electronics and Automation, home" onClick={closeMenu}>
          <img src="/images/ukanda-logo.png" alt="UKANDA Electronics & Automation" />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={23}/> : <Menu size={23}/>}
        </button>
        <nav className={`primary-navigation${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <div className="nav-links">{links.map(({label,id}) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'is-active' : ''} onClick={closeMenu}>{label}</a>
          ))}</div>
          <a className="button button-primary nav-cta" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>
  )
}
