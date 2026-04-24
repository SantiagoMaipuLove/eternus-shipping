const SERVICES_LINKS = ['Ocean Freight', 'Air Freight', 'Customs Clearance', 'Project Cargo', 'Supply Chain']
const COMPANY_LINKS  = ['About Us', 'Global Routes', 'Sustainability', 'Careers', 'News']
const LEGAL_LINKS    = ['Privacy Policy', 'Terms of Service', 'Cookie Policy']

export default function Footer() {
  return (
    <footer
      className="relative border-t border-white/[0.05] pt-20 pb-10"
      style={{ background: '#060c18' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-electric-blue flex items-center justify-center">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M3 17l2-7h14l2 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  <path d="M1 20s3-2 11-2 11 2 11 2" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-white text-[14px] tracking-widest">ETERNUS</div>
                <div className="text-muted text-[9px] tracking-[0.2em] uppercase">Shipping</div>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-[220px] mb-6">
              Global freight solutions that keep the world's commerce moving forward.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {['linkedin', 'twitter', 'instagram'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-muted hover:text-white hover:border-electric-blue/30 hover:bg-electric-blue/10 transition-all duration-200"
                  aria-label={s}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    {s === 'linkedin' && (
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    )}
                    {s === 'twitter' && (
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                    )}
                    {s === 'instagram' && (
                      <path d="M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5z M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {SERVICES_LINKS.map(l => (
                <li key={l}>
                  <a href="#services" className="text-muted hover:text-white text-sm transition-colors duration-200">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(l => (
                <li key={l}>
                  <a href="#" className="text-muted hover:text-white text-sm transition-colors duration-200">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA box */}
          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5">Ready to Ship?</h4>
            <div className="glass rounded-xl p-5 space-y-4">
              <p className="text-muted text-xs leading-relaxed">
                Get a competitive freight quote in under 24 hours.
              </p>
              <a
                href="#contact"
                className="block text-center bg-electric-blue text-white text-sm font-semibold py-3 rounded-lg hover:bg-[#3580FF] transition-colors duration-200"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted/50 text-xs">
            © {new Date().getFullYear()} Eternus Shipping LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map(l => (
              <a key={l} href="#" className="text-muted/40 hover:text-muted text-xs transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
