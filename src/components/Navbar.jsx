import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE } from './motion'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#certifications', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const sections = links.map(l => document.querySelector(l.href)).filter(Boolean)
      const current = sections.findLast(s => s.getBoundingClientRect().top <= 120)
      if (current) setActive('#' + current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <header className={`nav-bar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#home" onClick={e => go(e, '#home')} className="logo">Mubendiran</a>
        <nav className="nav-links">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={e => go(e, l.href)} className={active === l.href ? 'active' : ''}>
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-active"
                  className="nav-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mob-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={e => go(e, l.href)}>{l.label}</a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
