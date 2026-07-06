import { motion } from 'framer-motion'
import { FiZap, FiMessageSquare, FiFileText, FiShield } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function GithubIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function TelegramIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.89 8.231l-1.972 9.287c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394a.555.555 0 0 1-.442.215l.215-3.044 5.533-5.006c.241-.215-.054-.334-.373-.124l-6.839 4.305-2.951-.92c-.642-.201-.655-.642.134-.952l11.516-4.437c.535-.198 1.002.128.809 1.084z" />
    </svg>
  )
}

const FOOTER_LINKS = [
  {
    heading: 'Products',
    links: [
      { label: 'Residential Proxies', href: '/#pricing' },
      { label: 'Datacenter Proxies', href: '/#pricing' },
      { label: 'Mobile Proxies', href: '/#pricing' },
      { label: 'ISP Proxies', href: '/#pricing' },
      { label: 'Rotating Proxies', href: '/#pricing' },
    ],
  },
  {
    heading: 'Use Cases',
    links: [
      { label: 'Web Scraping', href: '#' },
      { label: 'Ad Verification', href: '#' },
      { label: 'Brand Protection', href: '#' },
      { label: 'Market Research', href: '#' },
      { label: 'SEO Monitoring', href: '#' },
    ],
  },
  {
    heading: 'Developers',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/docs' },
      { label: 'SDK Libraries', href: '/docs' },
      { label: 'Status Page', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Legal', href: '/privacy' },
      { label: 'Contact', href: '#' },
    ],
  },
]

const SOCIAL = [
  { icon: <TelegramIcon size={17} />, href: 'https://t.me/bxnnyzzz', label: 'Telegram' },
  { icon: <GithubIcon size={17} />, href: 'https://github.com/bxnnyzzz', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer
      style={{
        padding: '80px 32px 40px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: 200,
          background: 'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(230,57,70,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '260px repeat(4, 1fr)',
            gap: 40,
            marginBottom: 64,
          }}
          className="footer-grid"
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'linear-gradient(135deg, #E63946, #C1121F)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FiZap size={16} color="#fff" />
              </div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700, fontSize: 18, color: '#F1F5F9',
                letterSpacing: '-0.02em',
              }}>
                NexusProxy
              </span>
            </div>

            <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7, marginBottom: 24, maxWidth: 220 }}>
              Infrastructure you can build on. 185M+ IPs, zero logs, always on.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <FiShield size={14} style={{ color: '#E63946' }} />
              <span style={{ fontSize: 12, color: '#64748B' }}>SOC 2 Type II Certified</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <FiFileText size={14} style={{ color: '#E63946' }} />
              <span style={{ fontSize: 12, color: '#64748B' }}>GDPR Compliant</span>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 36, height: 36, borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#64748B',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#F1F5F9'
                    e.currentTarget.style.background = 'rgba(110,58,255,0.15)'
                    e.currentTarget.style.borderColor = 'rgba(110,58,255,0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#64748B'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: '#F1F5F9',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                {col.heading}
              </div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {col.links.map((link) => (
                  <li key={link.label} style={{ marginBottom: 10 }}>
                    <Link
                      to={link.href}
                      style={{
                        fontSize: 14, color: '#64748B', textDecoration: 'none',
                        transition: 'color 0.18s',
                        fontFamily: "'Inter', sans-serif",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#94A3B8'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.05)',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 13, color: '#475569' }}>
            © 2025 NexusProxy. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Acceptable Use', href: '/terms' },
            ].map((l) => (
              <Link
                key={l.label}
                to={l.href}
                style={{
                  fontSize: 13, color: '#475569', textDecoration: 'none',
                  transition: 'color 0.18s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#94A3B8'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          footer { padding: 56px 20px 32px !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  )
}
