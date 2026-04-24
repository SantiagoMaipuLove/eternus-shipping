'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const STATS = [
  { end: 15,    suffix: '+',  label: 'Years of Experience',    description: 'Serving global trade since 2009' },
  { end: 500,   suffix: '+',  label: 'Enterprise Clients',     description: 'Across 14 industry verticals' },
  { end: 50,    suffix: '+',  label: 'Countries Covered',      description: 'All major and emerging markets' },
  { end: 99.8,  suffix: '%',  label: 'On-Time Delivery',       description: 'Contractually guaranteed SLA' },
  { end: 4.2,   suffix: 'B', prefix: '$', label: 'Cargo Value Moved',     description: 'In fiscal year 2024' },
  { end: 200,   suffix: '+',  label: 'Carrier Partners',       description: 'Sea, air, road & rail' },
]

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Animate each counter
      sectionRef.current?.querySelectorAll<HTMLElement>('.stat-number').forEach(el => {
        const end    = parseFloat(el.dataset.end    ?? '0')
        const isFloat = end % 1 !== 0

        ScrollTrigger.create({
          trigger: el,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              { val: 0 },
              { val: end },
              {
                duration: 2,
                ease: 'power2.out',
                onUpdate() {
                  el.textContent = isFloat
                    ? (this.targets()[0] as { val: number }).val.toFixed(1)
                    : String(Math.round((this.targets()[0] as { val: number }).val))
                },
              },
            )
          },
        })
      })

      gsap.from('.stat-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.stats-header > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-header',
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
      id="stats"
      className="relative py-32 lg:py-44 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #080f1e 0%, #0A1628 100%)' }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(30,111,255,0.06) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="stats-header text-center mb-20">
          <p className="text-electric-blue text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            By the Numbers
          </p>
          <h2
            className="font-bold text-white tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Scale That Speaks for Itself
          </h2>
        </div>

        {/* Grid */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {STATS.map(s => (
            <div
              key={s.label}
              className="stat-card glass rounded-2xl p-8 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/0 to-electric-blue/0 group-hover:from-electric-blue/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
              <div className="relative">
                <div className="flex items-end gap-1 mb-3 leading-none">
                  {s.prefix && (
                    <span className="text-electric-blue text-2xl font-bold mb-1">{s.prefix}</span>
                  )}
                  <span
                    className="stat-number text-5xl lg:text-6xl font-bold text-white tabular-nums"
                    data-end={s.end}
                  >
                    0
                  </span>
                  <span className="text-electric-blue text-2xl lg:text-3xl font-bold mb-1">
                    {s.suffix}
                  </span>
                </div>
                <div className="text-white text-sm font-semibold mb-1">{s.label}</div>
                <div className="text-muted text-xs leading-relaxed">{s.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
