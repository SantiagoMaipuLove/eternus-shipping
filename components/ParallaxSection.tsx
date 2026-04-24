'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const PILLARS = [
  {
    title: 'Global Network',
    body: '300+ port partnerships and carrier alliances spanning every major trade lane.',
  },
  {
    title: 'On-Time Promise',
    body: '99.8% on-time delivery backed by contractual SLAs and 24/7 monitoring.',
  },
  {
    title: 'White-Glove Care',
    body: 'A dedicated account manager for every client — not a ticket system.',
  },
]

export default function ParallaxSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef      = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Parallax: background moves slower than scroll (classic CSS-based)
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.from('.parallax-content > *', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.parallax-content',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.pillar-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pillars-row',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden py-40 lg:py-56"
    >
      {/* Parallax background layer */}
      <div
        ref={bgRef}
        className="absolute inset-[-20%] z-0"
        style={{
          background: `
            radial-gradient(ellipse 120% 80% at 60% 40%, rgba(30,111,255,0.12) 0%, transparent 65%),
            radial-gradient(ellipse 80% 60% at 20% 70%, rgba(30,111,255,0.07) 0%, transparent 55%),
            linear-gradient(180deg, #0b1a30 0%, #080f1e 100%)
          `,
        }}
      />

      {/* Grid lines (decorative) */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="parallax-content mb-20 max-w-3xl">
          <p className="text-electric-blue text-xs font-semibold tracking-[0.3em] uppercase mb-5">
            Why Eternus
          </p>
          <h2
            className="font-bold text-white leading-tight tracking-tight mb-8"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Built for the Companies
            <br />
            That Can&apos;t Afford Delays
          </h2>
          <p className="text-muted text-base lg:text-lg leading-relaxed max-w-xl">
            Fifteen years of shipping expertise distilled into a seamless platform —
            where freight intelligence meets world-class logistics execution.
          </p>
        </div>

        {/* Pillars */}
        <div className="pillars-row grid md:grid-cols-3 gap-8">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="pillar-card glass rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-electric-blue/0 via-electric-blue/50 to-electric-blue/0" />
              <div className="text-4xl font-bold text-white/[0.04] mb-4 select-none">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{p.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Full-width featured metric strip */}
        <div
          className="mt-16 glass rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/5 to-transparent" />
          <div className="relative">
            <div
              className="font-bold text-white mb-2"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              $4.2B+
            </div>
            <div className="text-muted text-sm tracking-wide uppercase">
              Cargo Value Moved in 2024
            </div>
          </div>
          <div className="relative hidden lg:block w-px h-16 bg-white/10" />
          <p className="relative text-muted text-sm lg:text-base leading-relaxed max-w-md">
            Eternus handled over 4.2 billion dollars in cargo value last year across
            ocean, air, and intermodal shipments — without a single contractual breach.
          </p>
          <a
            href="#contact"
            className="relative flex-shrink-0 inline-flex items-center gap-2 bg-electric-blue text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#3580FF] transition-colors duration-300"
          >
            Start Shipping
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
