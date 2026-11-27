import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ onNavigate }) {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
      const sections = ['experience', 'skills', 'projects', 'contact']
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) current = id
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (id) => {
    setActive(id)
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <nav
      className={`w-full px-6 md:px-10 py-4 flex items-center justify-between bg-black sticky top-0 z-50 transition-all duration-200 ${
        scrolled ? 'border-b border-[#222222]' : ''
      }`}
    >
      {/* Left: Personal Logo / Name */}
      <button
        onClick={() => handleNav('home')}
        className="text-white font-bold text-base md:text-lg font-heading tracking-tight hover:opacity-75 transition-opacity"
      >
        Suganth G
      </button>

      {/* Right: Desktop Navigation Links + Resume Button */}
      <div className="hidden md:flex items-center gap-7">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => handleNav(link.id)}
            className={`relative py-1 text-xs lg:text-sm font-medium transition-colors duration-200 ${
              active === link.id
                ? 'text-white font-semibold'
                : 'text-[#B3B3B3] hover:text-white'
            }`}
          >
            {link.label}
            {active === link.id && (
              <motion.span
                layoutId="navActiveUnderline"
                className="absolute left-0 right-0 -bottom-0.5 h-px bg-white"
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              />
            )}
          </button>
        ))}

        <a
          href="/Suganth_G_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-[#444444] bg-black text-white px-3.5 py-1.5 text-xs font-medium rounded-sm hover:border-white hover:bg-white hover:text-black transition-colors duration-200"
        >
          Resume
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="absolute top-full left-0 w-full bg-black border-b border-[#222222] z-50 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`w-full text-left px-6 py-3.5 text-sm border-b border-[#222222] last:border-0 ${
                  active === link.id ? 'text-white font-semibold bg-[#111111]' : 'text-[#B3B3B3] hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="px-6 py-3.5">
              <a
                href="/Suganth_G_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-block border border-[#444444] bg-black text-white px-4 py-1.5 text-xs font-medium rounded-sm hover:border-white hover:bg-white hover:text-black transition-colors"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
