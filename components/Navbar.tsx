'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'Services',  href: '#services' },
  { label: 'Routes',    href: '#routes' },
  { label: 'About',     href: '#about' },
  { label: 'Stats',     href: '#stats' },
  { label: 'Contact',   href: '#contact' },
]

export default function Navbar() {
  const navRef  = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    // Initial entrance
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out', delay: 1.2 },
    )

    // Solid-on-scroll (avoids Lenis fighting with manual scroll listeners)
    ScrollTrigger.create({
      start: 'top -72',
      onEnter:    () => setSolid(true),
      onLeaveBack: () => setSolid(false),
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 px-6 lg:px-14 py-5 flex items-center justify-between transition-all duration-500 ${
        solid
          ? 'bg-[rgba(10,22,40,0.92)] backdrop-blur-2xl shadow-[0_1px_0_rgba(255,255,255,0.05)]'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <a href="#" className="flex items-center gap-3 group">
        <div className="relative w-9 h-9 rounded-xl bg-electric-blue flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
          {/* Stylised ship / wave icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 17l2-7h14l2 7"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
            <path
              d="M7 10V7a5 5 0 0 1 10 0v3"
              stroke="white" strokeWidth="2" strokeLinecap="round"
            />
            <path
              d="M1 20s3-2 11-2 11 2 11 2"
              stroke="white" strokeWidth="2" strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-bold text-white text-[15px] tracking-widest">ETERNUS</span>
          <span className="text-muted text-[9px] tracking-[0.2em] uppercase">Shipping</span>
        </div>
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {LINKS.map(l => (
          <a
            key={l.href}
            href={l.href}
            className="relative text-muted hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 group"
          >
            {l.label}
            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-electric-blue group-hover:w-full transition-all duration-300" />
          </a>
        ))}
      </div>

      {/* Desktop CTA */}
      <a
        href="#contact"
        className="hidden md:inline-flex items-center gap-2 border border-electric-blue/30 bg-electric-blue/8 hover:bg-electric-blue text-electric-blue hover:text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
      >
        Get a Quote
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(o => !o)}
        className="md:hidden flex flex-col gap-[5px] p-2"
        aria-label="Toggle navigation"
      >
        <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
      </button>

      {/* Mobile drawer */}
      <div
        className={`md:hidden absolute top-full inset-x-0 bg-[rgba(8,18,36,0.98)] backdrop-blur-2xl border-t border-white/[0.06] transition-all duration-300 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 space-y-px">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center py-3.5 text-muted hover:text-white border-b border-white/[0.04] text-sm font-medium tracking-wide transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center bg-electric-blue text-white px-5 py-3.5 rounded-full text-sm font-semibold"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </nav>
  )
}
