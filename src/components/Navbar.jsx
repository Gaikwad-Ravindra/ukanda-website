import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products & Solutions', href: '/products' },
  { label: 'Industries / Applications', href: '/industries' },
  { label: 'Projects', href: '/projects' },
  { label: 'Images', href: '/images' },
  { label: 'Videos', href: '/videos' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="UKANDA Electronics and Automation, home" onClick={closeMenu}>
          <img src="/images/ukanda-logo.png" alt="UKANDA Electronics & Automation" />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={23}/> : <Menu size={23}/>}
        </button>
        <nav className={`primary-navigation${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <div className="nav-links">
            {links.map(({ label, href }) => {
              const isActive = currentPath === href || (href === '/products' && currentPath.startsWith('/products/'))
              return (
                <a
                  key={href}
                  href={href}
                  className={isActive ? 'is-active' : ''}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              )
            })}
          </div>
          <a className="button button-primary nav-cta" href="/contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>
  )
}
