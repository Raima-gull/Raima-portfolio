import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, profileData } from '@/data'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.4, 0.7] },
    )
    sections.forEach((section) => observer.observe(section))

    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const jumpTo = (event, id) => {
    event.preventDefault()
    setOpen(false)
    setActive(id)
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
    window.requestAnimationFrame(() => {
      const section = document.getElementById(id)
      if (!section) return
      const headerOffset = window.matchMedia('(max-width: 780px)').matches ? 66 : 78
      const top = id === 'home' ? 0 : section.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' })
    })
  }

  return (
    <motion.header
      className={`site-header${scrolled ? ' site-header-scrolled' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label={`${profileData.name}, home`} onClick={(event) => jumpTo(event, 'home')}>
          <span className="brand-mark" aria-hidden="true">RG</span>
          <span className="brand-name">{profileData.name}<small>Developer · Creator</small></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(({ label, id }) => (
            <a key={id} className={`nav-link${active === id ? ' nav-link-active' : ''}`} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => jumpTo(event, id)}>
              {label}
              {active === id && <motion.span className="nav-indicator" layoutId="nav-indicator" transition={{ duration: reduceMotion ? 0 : 0.25 }} />}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav container"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            {navItems.map(({ label, id }, index) => (
              <a key={id} className={`mobile-nav-link${active === id ? ' nav-link-active' : ''}`} href={`#${id}`} onClick={(event) => jumpTo(event, id)}>
                <span className="mobile-nav-index">0{index + 1}</span>{label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
