'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const COLS = 90
const ROWS = 55
const PARTICLE_COUNT = COLS * ROWS

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let cleanup: (() => void) | undefined

    // ── Three.js ocean-wave particle system ──────────────────────────
    const initThree = async () => {
      const THREE = await import('three')
      const canvas = canvasRef.current
      if (!canvas) return

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        200,
      )
      camera.position.set(0, 3, 10)
      camera.lookAt(0, 0, 0)

      // Build grid of particles
      const positions   = new Float32Array(PARTICLE_COUNT * 3)
      const colors      = new Float32Array(PARTICLE_COUNT * 3)
      const baseY       = new Float32Array(PARTICLE_COUNT)

      const palette = [
        new THREE.Color('#1E6FFF'),
        new THREE.Color('#2558CC'),
        new THREE.Color('#3D8FFF'),
        new THREE.Color('#0B3B8F'),
        new THREE.Color('#5AACFF'),
      ]

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const i  = row * COLS + col
          const x  = (col / (COLS - 1) - 0.5) * 24
          const z  = (row / (ROWS - 1) - 0.5) * 16
          const y  = Math.sin(col * 0.25) * 0.35 + Math.cos(row * 0.3) * 0.25

          positions[i * 3]     = x
          positions[i * 3 + 1] = y
          positions[i * 3 + 2] = z
          baseY[i]             = y

          const c = palette[Math.floor(Math.random() * palette.length)]
          colors[i * 3]     = c.r
          colors[i * 3 + 1] = c.g
          colors[i * 3 + 2] = c.b
        }
      }

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3))

      const material = new THREE.PointsMaterial({
        size: 0.065,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      })

      const points = new THREE.Points(geometry, material)
      scene.add(points)

      // Mouse parallax targets
      let targetX = 0
      let targetY = 0
      const onMouseMove = (e: MouseEvent) => {
        targetX = (e.clientX / window.innerWidth  - 0.5) * 1.2
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.6
      }
      window.addEventListener('mousemove', onMouseMove)

      const clock = new THREE.Clock()
      let animId = 0

      const animate = () => {
        animId = requestAnimationFrame(animate)
        const t   = clock.getElapsedTime()
        const pos = geometry.attributes.position.array as Float32Array

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const x = pos[i * 3]
          const z = pos[i * 3 + 2]
          pos[i * 3 + 1] =
            baseY[i] +
            Math.sin(t * 0.55 + x * 0.35 + z * 0.15) * 0.45 +
            Math.cos(t * 0.3  + x * 0.2)              * 0.2
        }
        geometry.attributes.position.needsUpdate = true

        // Smooth camera drift following mouse
        camera.position.x += (targetX - camera.position.x) * 0.025
        camera.position.y += (-targetY + 3 - camera.position.y) * 0.025
        camera.lookAt(0, 0, 0)

        renderer.render(scene, camera)
      }
      animate()

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', onResize)

      cleanup = () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('resize', onResize)
        geometry.dispose()
        material.dispose()
        renderer.dispose()
      }
    }

    initThree()

    // ── GSAP text & UI reveal ─────────────────────────────────────────
    const section = sectionRef.current
    if (!section) return

    // Word-wrap each word in the headline
    const headline = section.querySelector<HTMLElement>('.hero-headline')
    if (headline) {
      const raw = headline.innerText
      headline.innerHTML = raw
        .split(' ')
        .map(
          word =>
            `<span class="word-wrap"><span class="word-inner">${word}</span></span>`,
        )
        .join(' ')
    }

    const tl = gsap.timeline({ delay: 0.25 })

    tl.from('.hero-badge', {
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: 'power3.out',
    })
      .from(
        '.word-inner',
        {
          y: '108%',
          duration: 1,
          stagger: 0.065,
          ease: 'power4.out',
        },
        '-=0.25',
      )
      .from(
        '.hero-sub',
        { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out' },
        '-=0.5',
      )
      .from(
        '.hero-btns > *',
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.45',
      )
      .from(
        '.hero-scroll',
        { opacity: 0, duration: 0.5 },
        '-=0.2',
      )

    return () => cleanup?.()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg,#050d19 0%,#0A1628 45%,#0d2040 100%)',
      }}
    >
      {/* Three.js canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.55 }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 20%, #060d1b 100%)',
        }}
      />
      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-navy to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 pt-36 pb-28">
        {/* Badge */}
        <div className="hero-badge mb-10">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.28em] uppercase text-electric-blue border border-electric-blue/25 bg-electric-blue/5 rounded-full px-5 py-2.5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
            Trusted Global Freight Partner
          </span>
        </div>

        {/* Headline */}
        <h1
          className="hero-headline font-bold text-white leading-[1.05] tracking-[-0.025em] mb-8"
          style={{ fontSize: 'clamp(2.8rem, 7.5vw, 7rem)' }}
        >
          Connecting Oceans,
          <br />
          Delivering Excellence
        </h1>

        {/* Subline */}
        <p className="hero-sub text-muted text-lg lg:text-xl max-w-lg leading-relaxed mb-12">
          Global freight solutions trusted by{' '}
          <span className="text-white font-semibold">500+ companies</span>{' '}
          worldwide. We move what matters — on time, every time.
        </p>

        {/* CTAs */}
        <div className="hero-btns flex flex-wrap items-center gap-4">
          <a
            href="#services"
            className="group inline-flex items-center gap-3 bg-electric-blue text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#3580FF] transition-all duration-300"
            style={{ boxShadow: '0 0 32px rgba(30,111,255,0.35)' }}
          >
            Explore Services
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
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
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-white/15 text-white/75 hover:text-white hover:border-white/30 hover:bg-white/5 px-8 py-4 rounded-full font-semibold text-sm backdrop-blur-sm transition-all duration-300"
          >
            Get a Quote
          </a>
        </div>

        {/* Hero stats row */}
        <div className="mt-20 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/[0.06] pt-10">
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '500+', label: 'Global Clients' },
            { value: '50+', label: 'Countries Served' },
            { value: '99.8%', label: 'On-Time Delivery' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-[10px] text-muted tracking-widest uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="text-[9px] text-muted/60 tracking-[0.35em] uppercase">Scroll</span>
        <div className="relative w-px h-14 overflow-hidden rounded-full">
          <div className="absolute inset-0 w-full bg-gradient-to-b from-electric-blue to-transparent animate-scroll-line" />
        </div>
      </div>
    </section>
  )
}
