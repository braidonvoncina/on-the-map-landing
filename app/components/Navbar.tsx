'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import EarthPin from './EarthPin'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-bg/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <EarthPin className="h-12 w-auto group-hover:scale-105 transition-transform duration-200" />
          <span className="font-heading text-3xl text-brand-text leading-none">
            On The Map
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-brand-muted hover:text-brand-text transition-colors duration-150"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-brand-accent text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-brand-accent-dark hover:scale-[1.03] transition-all duration-150 shadow-btn"
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-brand-text"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-brand-bg/95 backdrop-blur-md border-t border-brand-border px-6 py-5 flex flex-col gap-4">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-brand-text font-medium py-1"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-brand-accent text-white font-medium px-5 py-3 rounded-xl text-center mt-1"
            onClick={() => setOpen(false)}
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  )
}
