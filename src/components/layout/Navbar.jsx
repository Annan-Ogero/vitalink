import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/',         label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about',    label: 'About' },
  { to: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.97)' : '#fff',
        borderBottom: '1px solid var(--neutral-200)',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        transition: 'background 0.2s, box-shadow 0.2s',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 68, gap: 32 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--teal-500)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {/* Placeholder icon — replace with real SVG logo at launch */}
            <span style={{ color: '#fff', fontSize: 18 }}>V</span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--neutral-900)', letterSpacing: '-0.01em' }}>
            VitaLink
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }}
             className="desktop-nav">
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding: '8px 14px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: location.pathname === l.to ? 500 : 400,
              color: location.pathname === l.to ? 'var(--teal-600)' : 'var(--neutral-600)',
              background: location.pathname === l.to ? 'var(--teal-50)' : 'transparent',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => { if (location.pathname !== l.to) e.currentTarget.style.background = 'var(--neutral-50)' }}
            onMouseLeave={e => { if (location.pathname !== l.to) e.currentTarget.style.background = 'transparent' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, marginLeft: 16 }}
             className="desktop-nav">
          <Link to="/join" className="btn-outline" style={{ padding: '9px 20px', fontSize: 14 }}>
            Join Team
          </Link>
          <Link to="/products" className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            Shop Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
          style={{
            marginLeft: 'auto', background: 'none', border: 'none',
            cursor: 'pointer', padding: 8, display: 'none',
            flexDirection: 'column', gap: 5,
          }}
        >
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--neutral-800)', borderRadius: 2, transition: 'transform 0.2s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--neutral-800)', borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--neutral-800)', borderRadius: 2, transition: 'transform 0.2s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: '#fff', borderTop: '1px solid var(--neutral-200)',
          padding: '16px 24px 24px',
        }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              display: 'block', padding: '12px 0',
              borderBottom: '1px solid var(--neutral-100)',
              fontSize: 16, color: location.pathname === l.to ? 'var(--teal-600)' : 'var(--neutral-800)',
              fontWeight: location.pathname === l.to ? 500 : 400,
            }}>
              {l.label}
            </Link>
          ))}
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/join" className="btn-outline" style={{ textAlign: 'center', justifyContent: 'center' }}>Join Team</Link>
            <Link to="/products" className="btn-primary" style={{ textAlign: 'center', justifyContent: 'center' }}>Shop Now</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
