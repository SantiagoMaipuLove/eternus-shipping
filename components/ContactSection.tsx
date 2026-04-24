'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const CARGO_TYPES = [
  'General Cargo',
  'Bulk Commodities',
  'Perishables / Reefer',
  'Hazardous Materials',
  'Project / Heavy-Lift',
  'Vehicles / RoRo',
  'Other',
]

const CONTACT_INFO = [
  {
    label: 'Global HQ',
    value: 'Dubai Maritime City, UAE',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'hello@eternusshipping.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: '24/7 Operations',
    value: '+971 4 XXX XXXX',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

type FormState = {
  name: string
  email: string
  company: string
  cargoType: string
  message: string
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [form, setForm]     = useState<FormState>({ name: '', email: '', company: '', cargoType: '', message: '' })
  const [sent, setSent]     = useState(false)
  const [loading, setLoading] = useState(false)

  useGSAP(
    () => {
      gsap.from('.contact-left > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })
      gsap.from('.contact-form-wrap', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: sectionRef },
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async submit (swap with real API call)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  const inputClass =
    'w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-electric-blue/50 focus:bg-electric-blue/[0.04] transition-all duration-200'

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 lg:py-44 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #070e1c 100%)' }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30,111,255,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-14">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div className="contact-left space-y-6">
            <p className="text-electric-blue text-xs font-semibold tracking-[0.3em] uppercase">
              Get in Touch
            </p>
            <h2
              className="font-bold text-white leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Ready to Move
              <br />
              Your Cargo?
            </h2>
            <p className="text-muted text-base leading-relaxed max-w-sm">
              Tell us what you need and one of our freight specialists will reach
              back within two business hours — guaranteed.
            </p>

            <div className="space-y-5 pt-4">
              {CONTACT_INFO.map(c => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-blue/10 border border-electric-blue/15 flex items-center justify-center text-electric-blue">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-muted text-xs uppercase tracking-wider mb-0.5">{c.label}</div>
                    <div className="text-white text-sm font-medium">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-form-wrap">
            <div className="glass rounded-2xl p-8 lg:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-electric-blue/15 border border-electric-blue/25 flex items-center justify-center mx-auto mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E6FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Message Received</h3>
                  <p className="text-muted text-sm">
                    A freight specialist will reach out within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-muted text-xs uppercase tracking-widest mb-2">Full Name</label>
                      <input
                        className={inputClass}
                        type="text"
                        placeholder="Jane Smith"
                        required
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-muted text-xs uppercase tracking-widest mb-2">Work Email</label>
                      <input
                        className={inputClass}
                        type="email"
                        placeholder="jane@acme.com"
                        required
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-2">Company</label>
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                    />
                  </div>

                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-2">Cargo Type</label>
                    <select
                      className={`${inputClass} cursor-pointer`}
                      value={form.cargoType}
                      onChange={e => setForm(f => ({ ...f, cargoType: e.target.value }))}
                    >
                      <option value="" className="bg-navy">Select cargo type…</option>
                      {CARGO_TYPES.map(t => (
                        <option key={t} value={t} className="bg-navy">{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-2">Message</label>
                    <textarea
                      className={`${inputClass} resize-none`}
                      rows={4}
                      placeholder="Describe your shipment requirements, origin/destination, timeline…"
                      required
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-electric-blue text-white py-4 rounded-xl font-semibold text-sm hover:bg-[#3580FF] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
                    style={{ boxShadow: '0 0 24px rgba(30,111,255,0.25)' }}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
