import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiZap, FiChevronDown } from 'react-icons/fi'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const PRODUCT_ITEMS = [
  { label: 'Residential', id: 'residential' },
  { label: 'Mobile', id: 'mobile' },
  { label: 'Datacenter', id: 'datacenter' },
  { label: 'Residential Unlimited', id: 'residential-unlimited' },
  { label: 'Datacenter Unlimited', id: 'datacenter-unlimited' },
]

const USE_CASE_ITEMS = ['Web Scraping', 'Ad Verification', 'Brand Protection', 'Market Research']

const NAV_LINKS = [
  { label: 'Products', sub: PRODUCT_ITEMS, type: 'products' },
  { label: 'Use Cases', sub: USE_CASE_ITEMS, type: 'usecases' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Docs', href: '/docs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [location.pathname])

  const scrollToPricing = (productId) => {
    setActiveDropdown(null)
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById('pricing')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        const card = document.getElementById(`product-${productId}`)
        if (card) {
          card.style.transition = 'box-shadow 0.4s, border-color 0.4s'
          card.style.boxShadow = '0 0 0 2px #6E3AFF, 0 0 40px rgba(110,58,255,0.4)'
          card.style.borderColor = '#6E3AFF'
          setTimeout(() => {
            card.style.boxShadow = ''
            card.style.borderColor = ''
          }, 2000)
        }
      }, 200)
    } else {
      const el = document.getElementById('pricing')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTimeout(() => {
        const card = document.getElementById(`product-${productId}`)
        if (card) {
          card.style.transition = 'box-shadow 0.4s, border-color 0.4s'
          card.style.boxShadow = '0 0 0 2px #6E3AFF, 0 0 40px rgba(110,58,255,0.4)'
          card.style.borderColor = '#6E3AFF'
          setTimeout(() => {
            card.style.boxShadow = ''
            card.style.borderColor = ''
          }, 2000)
        }
      }, 600)
    }
  }

  const handlePricingClick = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}
    >
      <div
        style={{
          margin: '12px 16px 0',
          borderRadius: '16px',
          padding: '0 24px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(8,10,15,0.92)' : 'rgba(8,10,15,0.5)',
          backdropFilter: 'blur(24px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
          border: '1px solid rgba(255,255,255,0.08)',
          transition: 'background 0.35s ease, box-shadow 0.35s ease',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, flexShrink: 0,
            background: 'linear-gradient(135deg, #E63946, #C1121F)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FiZap size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: '#F1F5F9', letterSpacing: '-0.02em' }}>
            NexusProxy
          </span>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-nav">
          {NAV_LINKS.map((link) => (
            <div
              key={link.label}
              style={{ position: 'relative' }}
              onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.href ? (
                link.href.startsWith('/') && !link.href.includes('#') ? (
                  <Link
                    to={link.href}
                    style={{
                      display: 'inline-flex', alignItems: 'center',
                      padding: '8px 14px', background: 'none', border: 'none',
                      color: location.pathname === link.href ? '#F1F5F9' : '#94A3B8',
                      fontSize: 14, fontWeight: 500, cursor: 'pointer', borderRadius: 8,
                      textDecoration: 'none', fontFamily: "'Inter', sans-serif",
                      transition: 'color 0.2s, background 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#F1F5F9'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = location.pathname === link.href ? '#F1F5F9' : '#94A3B8'; e.currentTarget.style.background = 'none' }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={handlePricingClick}
                    style={{
                      display: 'inline-flex', alignItems: 'center',
                      padding: '8px 14px', color: '#94A3B8',
                      fontSize: 14, fontWeight: 500, cursor: 'pointer', borderRadius: 8,
                      textDecoration: 'none', fontFamily: "'Inter', sans-serif",
                      transition: 'color 0.2s, background 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#F1F5F9'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.background = 'none' }}
                  >
                    {link.label}
                  </a>
                )
              ) : (
                <button
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '8px 14px', background: 'none', border: 'none',
                    color: '#94A3B8', fontSize: 14, fontWeight: 500,
                    cursor: 'pointer', borderRadius: 8,
                    transition: 'color 0.2s, background 0.2s',
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#F1F5F9'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.background = 'none' }}
                >
                  {link.label}
                  <FiChevronDown size={13} style={{
                    opacity: 0.6,
                    transition: 'transform 0.2s',
                    transform: activeDropdown === link.label ? 'rotate(180deg)' : 'none',
                  }} />
                </button>
              )}

              <AnimatePresence>
                {link.sub && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    style={{
                      position: 'absolute', top: '100%', left: '50%',
                      transform: 'translateX(-50%)',
                      marginTop: 8, padding: 8,
                      background: 'rgba(10,12,18,0.97)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 14, minWidth: 210,
                      boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(110,58,255,0.08)',
                    }}
                  >
                    {link.type === 'products'
                      ? link.sub.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToPricing(item.id)}
                          style={{
                            display: 'block', width: '100%', textAlign: 'left',
                            padding: '10px 14px', color: '#94A3B8', fontSize: 14,
                            fontWeight: 500, textDecoration: 'none', borderRadius: 8,
                            background: 'none', border: 'none', cursor: 'pointer',
                            transition: 'color 0.18s, background 0.18s',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#F5F0EB'; e.currentTarget.style.background = 'rgba(230,57,70,0.1)' }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.background = 'transparent' }}
                        >
                          {item.label}
                        </button>
                      ))
                      : link.sub.map((sub) => (
                        <a
                          key={sub}
                          href="#"
                          style={{
                            display: 'block', padding: '10px 14px', color: '#94A3B8',
                            fontSize: 14, fontWeight: 500, textDecoration: 'none',
                            borderRadius: 8, transition: 'color 0.18s, background 0.18s',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#F5F0EB'; e.currentTarget.style.background = 'rgba(230,57,70,0.1)' }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.background = 'transparent' }}
                        >
                          {sub}
                        </a>
                      ))
                    }
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="desktop-nav">
          <button
            style={{
              padding: '8px 18px', background: 'none', border: '1px solid rgba(255,255,255,0.12)',
              color: '#94A3B8', fontSize: 14, fontWeight: 500, borderRadius: 8, cursor: 'pointer',
              transition: 'all 0.2s', fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#F1F5F9'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
          >
            Sign in
          </button>
          <button className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            Get started
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: '#94A3B8', cursor: 'pointer', padding: 8,
          }}
          id="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            style={{
              margin: '8px 16px 0', borderRadius: 16, padding: '16px 20px',
              background: 'rgba(8,10,15,0.97)', backdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.1)',
              maxHeight: 'calc(100vh - 100px)', overflowY: 'auto',
            }}
          >
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 12, marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Space Grotesk', sans-serif", marginBottom: 8 }}>
                Products
              </div>
              {PRODUCT_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToPricing(item.id)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '10px 0', color: '#94A3B8', fontSize: 15,
                    fontWeight: 500, background: 'none', border: 'none',
                    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <a
              href="/#pricing"
              onClick={handlePricingClick}
              style={{
                display: 'block', padding: '12px 0', color: '#94A3B8',
                fontSize: 15, fontWeight: 500, textDecoration: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Pricing
            </a>
            <Link
              to="/docs"
              style={{
                display: 'block', padding: '12px 0', color: '#94A3B8',
                fontSize: 15, fontWeight: 500, textDecoration: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Docs
            </Link>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button className="btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '11px 16px', fontSize: 14 }}>Sign in</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '11px 16px', fontSize: 14 }}>Get started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          #mobile-menu-toggle { display: flex !important; }
        }
      `}</style>
    </motion.header>
  )
}
