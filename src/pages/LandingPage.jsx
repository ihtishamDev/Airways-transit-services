import { PrimaryBtn, OutlineBtn } from '../components/UI'
import { COMPANY, AGENTS, COUNTRIES } from '../constants'
import heroImg from '../assets/ahad1.png'

const SERVICES = [
  {
    icon: '📦',
    title: 'International Courier & Cargo',
    desc: 'Reliable worldwide shipping powered by trusted partners — DHL, FedEx, UPS, TCS, Leopards, M&P and TRAX.',
  },
  {
    icon: '📄',
    title: 'Documents & Parcel Shipping',
    desc: 'Fast, secure delivery for documents, non-document items and parcels — door to door.',
  },
  {
    icon: '🎁',
    title: 'Gift Declaration & Proforma Invoices',
    desc: 'Hassle-free gift invoicing with itemized proforma invoices for smooth customs clearance.',
  },
  {
    icon: '🧾',
    title: 'Challan & Waybill Generation',
    desc: 'Professionally printed consignment challans with barcodes, generated instantly for every booking.',
  },
  {
    icon: '🌍',
    title: 'Worldwide Destinations',
    desc: `Ship confidently to ${COUNTRIES.slice(1, 6).join(', ')} and many more destinations.`,
  },
  {
    icon: '📍',
    title: 'Real-Time Status Tracking',
    desc: 'Stay informed with live shipment status — Pending, In Transit, Delivered or Cancelled.',
  },
]

const WHY_US = [
  { icon: '⚡', title: 'Fast & Reliable', desc: 'Quick turnarounds and on-time deliveries every time.' },
  { icon: '🔒', title: 'Secure Handling', desc: 'Your shipments and documents are handled with care.' },
  { icon: '💰', title: 'Affordable Rates', desc: 'Competitive pricing across all our courier services.' },
  { icon: '🤝', title: 'Trusted Partners', desc: 'Backed by leading global courier networks.' },
]

export default function LandingPage({ onLogin }) {
  return (
    <div className="min-h-screen" style={{ background: '#ffffff' }}>
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50"
        style={{
          background: 'linear-gradient(135deg, #060d1f 0%, #0d1b3e 40%, #1a2f5a 70%, #1e3a8a 100%)',
          boxShadow: '0 4px 24px rgba(13,27,62,0.35)'
        }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center flex-shrink-0 shadow-lg"
              style={{ boxShadow: '0 0 0 2px rgba(245,158,11,0.5)' }}>
              <img src="/logo.png" alt="ATS Logo" className="w-9 h-9 object-contain"
                onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
              <div className="hidden w-9 h-9 items-center justify-center text-xs font-black text-blue-900">ATS</div>
            </div>
            <div>
              <div className="font-extrabold text-white text-sm leading-tight tracking-tight">
                {COMPANY.name}
              </div>
              <div className="text-xs text-yellow-400 leading-tight font-medium">
                Challan Management System
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7">
            <a href="#services" className="text-sm font-semibold text-blue-200 hover:text-yellow-400 transition-all">Services</a>
            <a href="#why-us" className="text-sm font-semibold text-blue-200 hover:text-yellow-400 transition-all">Why Us</a>
            <a href="#contact" className="text-sm font-semibold text-blue-200 hover:text-yellow-400 transition-all">Contact</a>
          </nav>

          <button onClick={onLogin}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 4px 14px rgba(245,158,11,0.4)' }}>
            Login
          </button>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="anim-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border-2 mb-5"
            style={{ background: 'rgba(245,158,11,0.10)', borderColor: '#f59e0b', color: '#92400e' }}>
            ✈️ Trusted Courier & Cargo Partner
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight" style={{ color: '#0d1b3e' }}>
            Your Shipments,
            <br />
            <span style={{ color: '#d97706' }}>Delivered with Care.</span>
          </h1>
          <p className="text-slate-500 text-base mt-5 max-w-lg">
            {COMPANY.name} provides fast, secure and affordable courier &amp; cargo
            solutions — from documents and parcels to gift shipments — connecting
            Pakistan to the world.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <PrimaryBtn onClick={onLogin} className="px-8">
              Login to Dashboard
            </PrimaryBtn>
            <OutlineBtn onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Our Services
            </OutlineBtn>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-10">
            {AGENTS.map(a => (
              <span key={a} className="px-3 py-1.5 rounded-lg text-xs font-bold"
                style={{ border: '1px solid #d1d5db', background: '#ffffff', color: '#64748b' }}>
                {a}
              </span>
            ))}
          </div>
        </div>

        <div className="anim-fade-up flex justify-center" style={{ animationDelay: '120ms' }}>
          <img src={heroImg} alt="Airways Transit Services"
            className="w-full max-w-md drop-shadow-2xl anim-float rounded-full"
            style={{ filter: 'drop-shadow(0 20px 60px rgba(13,27,62,0.18))' }}
            onError={e => { e.target.style.display = 'none' }} />
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────── */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center mb-10 anim-fade-up">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">What We Offer</div>
          <h2 className="text-3xl font-black tracking-tight" style={{ color: '#0d1b3e' }}>Our Services</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            Everything you need to book, document and track your shipments — all in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="anim-fade-up p-6 rounded-2xl"
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                animationDelay: `${i * 60}ms`,
                boxShadow: '0 2px 12px rgba(13,27,62,0.07)',
                transition: 'transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #0d1b3e 0%, #1a2f5a 50%, #1e3a8a 100%)'
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(13,27,62,0.25)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.querySelector('h3').style.color = '#ffffff'
                e.currentTarget.querySelector('p').style.color = '#bfdbfe'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#ffffff'
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(13,27,62,0.07)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.querySelector('h3').style.color = '#1e293b'
                e.currentTarget.querySelector('p').style.color = '#64748b'
              }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ background: 'linear-gradient(135deg, #0d1b3e, #1d4ed8)' }}>
                {s.icon}
              </div>
              <h3 className="font-bold text-sm mb-1.5" style={{ color: '#1e293b', transition: 'color 0.2s ease' }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b', transition: 'color 0.2s ease' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Us ─────────────────────────────────────────── */}
      <section id="why-us" className="max-w-7xl mx-auto px-6 py-14">
        <div className="rounded-3xl p-10 anim-fade-up"
          style={{ background: 'linear-gradient(135deg,#0d1b3e 0%,#1a2f5a 50%,#1e3a8a 100%)', boxShadow: '0 8px 32px rgba(13,27,62,0.2)' }}>
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">Why Choose Us</div>
            <h2 className="text-3xl font-black tracking-tight text-white">Built on Trust & Speed</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_US.map((w, i) => (
              <div key={w.title} className="rounded-2xl p-5 text-center anim-fade-up"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', animationDelay: `${i * 60}ms` }}>
                <div className="text-3xl mb-3">{w.icon}</div>
                <h3 className="font-bold text-white text-sm mb-1.5">{w.title}</h3>
                <p className="text-blue-200 text-xs leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / Footer ──────────────────────────────────── */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-14">
        <div className="p-8 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6 anim-fade-up text-center md:text-left"
          style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(13,27,62,0.07)' }}>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">Address</div>
            <p className="text-slate-600 text-sm">{COMPANY.address}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">Call Us</div>
            <p className="text-slate-600 text-sm font-mono-custom">{COMPANY.phone}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">Staff Access</div>
            <PrimaryBtn onClick={onLogin} className="mt-1 inline-flex">Login to Dashboard</PrimaryBtn>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-8">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </p>
      </section>
    </div>
  )
}