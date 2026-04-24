'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SERVICES = [
  {
    number: '01',
    title: 'Ocean Freight',
    description:
      'Full container load and LCL services connecting every major seaport across all continents. Guaranteed schedules, real-time tracking.',
    features: ['FCL & LCL Options', 'Port-to-Door Delivery', 'Reefer & Hazmat', 'Real-Time Tracking'],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20s4-2 10-2 10 2 10 2" />
        <path d="M5 17l2-8h10l2 8" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
    ),
    gradient: 'from-[#1E6FFF]/15 to-[#0A3B8F]/5',
    glowColor: 'rgba(30,111,255,0.15)',
  },
  {
    number: '02',
    title: 'Air Freight',
    description:
      'Time-critical shipments moved fast. Access to 300+ global destinations with express next-day and charter options.',
    features: ['Express & Standard', 'Charter Services', 'Dangerous Goods', 'Live Animals'],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2L16 11l3.5-3.5A2 2 0 0 0 17 4.5L13.5 8l-8.4-1.8a.5.5 0 0 0-.5.8L7 9l-2 3.5L9 11l.5 3.5" />
        <line x1="2" y1="22" x2="22" y2="2" />
      </svg>
    ),
    gradient: 'from-[#3D8FFF]/15 to-[#1555AA]/5',
    glowColor: 'rgba(61,143,255,0.15)',
  },
  {
    number: '03',
    title: 'Customs Clearance',
    description:
      'Expert brokerage ensuring frictionless passage at any port of entry. HS classification, duty optimisation, and full compliance.',
    features: ['Duty Optimization', 'HS Classification', 'Documentation', 'Trade Compliance'],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9h6M9 12h6M9 15h4" />
        <path d="M7 3v18" />
      </svg>
    ),
    gradient: 'from-[#5AACFF]/10 to-[#0A3B8F]/5',
    glowColor: 'rgba(90,172,255,0.12)',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.service-card', {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.services-header > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-header',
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
      id="services"
      className="relative py-32 lg:py-44"
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #0b1a30 100%)' }}
    >
      {/* Subtle top border glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric-blue/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="services-header mb-20 max-w-2xl">
          <p className="text-electric-blue text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            What We Do
          </p>
          <h2
            className="font-bold text-white leading-tight tracking-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            End-to-End Freight Solutions
          </h2>
          <p className="text-muted text-base lg:text-lg leading-relaxed">
            From a single pallet to full vessel charters — we handle every stage of
            your global supply chain with precision and care.
          </p>
        </div>

        {/* Cards */}
        <div className="services-grid grid md:grid-cols-3 gap-6">
          {SERVICES.map(s => (
            <motion.div
              key={s.number}
              className={`service-card glass glass-hover relative rounded-2xl p-8 lg:p-10 overflow-hidden group`}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
            >
              {/* Background gradient glow on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Number */}
                <div className="flex items-start justify-between mb-8">
                  <span className="text-5xl font-bold text-white/5 leading-none select-none">
                    {s.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center text-electric-blue group-hover:bg-electric-blue/20 transition-colors duration-300">
                    {s.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
                  {s.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed mb-8">
                  {s.description}
                </p>

                {/* Feature pills */}
                <ul className="flex flex-wrap gap-2 mb-8">
                  {s.features.map(f => (
                    <li
                      key={f}
                      className="text-[11px] text-muted/80 border border-white/[0.07] rounded-full px-3 py-1"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-electric-blue text-sm font-semibold group/link"
                >
                  Learn more
                  <svg
                    className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
