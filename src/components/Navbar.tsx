
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import '../styles/Navbar.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-inner">
        <a className="brand" href="#home">
          <span className="brand-icon">✦</span>
          TRISHA<span>.exe</span>
        </a>

        <nav
          id="main-navigation"
          className={`nav-links ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            Let's talk
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}