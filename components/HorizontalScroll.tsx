'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const ROUTES = [
  {
    id: '01',
    name: 'Trans-Pacific',
    from: 'Asia',
    to: 'Americas',
    ports: ['Shanghai', 'Los Angeles', 'Vancouver'],
    transit: '14–18 days',
    frequency: 'Daily departures',
    color: '#1E6FFF',
  },
  {
    id: '02',
    name: 'Trans-Atlantic',
    from: 'Europe',
    to: 'Americas',
    ports: ['Rotterdam', 'Hamburg', 'New York'],
    transit: '8–12 days',
    frequency: '3× per week',
    color: '#2A80FF',
  },
  {
    id: '03',
    name: 'Asia–Europe',
    from: 'East Asia',
    to: 'Northern Europe',
    ports: ['Singapore', 'Colombo', 'Felixstowe'],
    transit: '21–28 days',
    frequency: 'Weekly',
    color: '#3D8FFF',
  },
  {
    id: '04',
    name: 'Indian Ocean',
    from: 'Middle East',
    to: 'South Asia',
    ports: ['Jebel Ali', 'Mundra', 'Colombo'],
    transit: '4–7 days',
    frequency: 'Daily departures',
    color: '#5AACFF',
  },
  {
    id: '05',
    name: 'Mediterranean',
    from: 'Southern Europe',
    to: 'North Africa',
    ports: ['Valencia', 'Algeciras', 'Tanger Med'],
    transit: '2–4 days',
    frequency: 'Daily departures',
    color: '#6BAAFF',
  },
]

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      const track   = trackRef.current
      if (!section || !track) return

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth)

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Individual card fade-in as they enter viewport during horizontal scroll
      track.querySelectorAll<HTMLElement>('.route-card').forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: () => `top top+=${i * 80}`,
            toggleActions: 'play none none reverse',
          },
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="routes"
      className="relative overflow-hidden"
      style={{ background: '#070e1c' }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent" />

      {/* Sticky header visible while pinned */}
      <div className="absolute top-10 left-6 lg:left-14 z-20">
        <p className="text-electric-blue text-xs font-semibold tracking-[0.3em] uppercase mb-2">
          Global Routes
        </p>
        <h2
          className="font-bold text-white tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
        >
          Every Ocean. Every Port.
        </h2>
      </div>

      {/* Progress hint */}
      <div className="absolute top-10 right-6 lg:right-14 z-20 flex items-center gap-2 text-muted/50 text-xs tracking-widest uppercase">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
        Scroll to explore
      </div>

      {/* Horizontal track */}
      <div ref={trackRef} className="h-scroll-track h-screen items-center pt-40 pb-16 pl-6 lg:pl-14 pr-[20vw] gap-6">
        {ROUTES.map(r => (
          <div
            key={r.id}
            className="route-card flex-shrink-0 glass rounded-2xl p-8 lg:p-10 w-[320px] lg:w-[380px] h-[380px] lg:h-[420px] flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Top glow bar */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, transparent, ${r.color}, transparent)` }}
            />

            <div>
              {/* Route number + badge */}
              <div className="flex items-start justify-between mb-8">
                <span className="text-5xl font-bold text-white/[0.04] select-none">{r.id}</span>
                <span
                  className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border"
                  style={{ color: r.color, borderColor: `${r.color}33`, background: `${r.color}10` }}
                >
                  Active Route
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{r.name}</h3>
              <p className="text-muted text-sm mb-6">
                {r.from} → {r.to}
              </p>

              {/* Key ports */}
              <div className="flex flex-wrap gap-2 mb-6">
                {r.ports.map(port => (
                  <span
                    key={port}
                    className="text-[11px] text-white/60 border border-white/10 rounded-full px-3 py-1"
                  >
                    {port}
                  </span>
                ))}
              </div>
            </div>

            <div>
              {/* Divider */}
              <div className="h-px bg-white/[0.06] mb-6" />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold text-white">{r.transit}</div>
                  <div className="text-muted text-[11px] uppercase tracking-wider mt-0.5">Transit Time</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white">{r.frequency}</div>
                  <div className="text-muted text-[11px] uppercase tracking-wider mt-0.5">Frequency</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
