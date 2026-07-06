import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCreditCard, FiWifi, FiDatabase, FiClock, FiServer } from 'react-icons/fi'

const PRODUCTS = [
  {
    id: 'residential',
    icon: <FiWifi size={24} />,
    name: 'Residential',
    tagline: 'Real-device IPs from 195 countries',
    price: '$0.99',
    unit: 'per GB',
    accent: '#6E3AFF',
    highlight: false,
  },
  {
    id: 'mobile',
    icon: <FiWifi size={24} />,
    name: 'Mobile',
    tagline: '4G/5G carrier IPs, highest trust score',
    price: '$1.5',
    unit: 'per GB',
    accent: '#C1121F',
    highlight: true,
  },
  {
    id: 'datacenter',
    icon: <FiDatabase size={24} />,
    name: 'Datacenter',
    tagline: 'High-speed, low-latency server IPs',
    price: '$0.5',
    unit: 'per GB',
    accent: '#3AF4FF',
    highlight: false,
  },
  {
    id: 'residential-unlimited',
    icon: <FiClock size={24} />,
    name: 'Residential Unlimited',
    tagline: 'Unlimited bandwidth, billed by time',
    price: '$4',
    unit: 'per Hour',
    accent: '#6E3AFF',
    highlight: false,
  },
  {
    id: 'datacenter-unlimited',
    icon: <FiServer size={24} />,
    name: 'Datacenter Unlimited',
    tagline: 'Full throughput, flat daily rate',
    price: '$5',
    unit: 'per Day',
    accent: '#3AF4FF',
    highlight: false,
  },
]

const PAYMENT_OPTIONS = [
  { icon: <FiCreditCard size={15} />, label: 'Card' },
  {
    icon: (
      <svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
      </svg>
    ),
    label: 'Crypto',
  },
  {
    icon: (
      <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M3 9h18M3 15h18M7 3v18M17 3v18" strokeLinecap="round" />
      </svg>
    ),
    label: 'Wire',
  },
]

function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        transition: { duration: 0.22 },
      }}
      id={`product-${product.id}`}
      style={{
        position: 'relative',
        borderRadius: 20,
        padding: '32px 28px',
        background: product.highlight
          ? `linear-gradient(145deg, ${product.accent}0F 0%, rgba(110,58,255,0.07) 100%)`
          : 'rgba(255,255,255,0.03)',
        border: product.highlight
          ? `1px solid ${product.accent}50`
          : '1px solid rgba(255,255,255,0.07)',
        boxShadow: product.highlight
          ? `0 0 60px ${product.accent}18, 0 0 120px ${product.accent}08`
          : 'none',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
      }}
    >
      {product.highlight && (
        <div style={{
          position: 'absolute',
          top: -12,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '4px 16px',
          background: `linear-gradient(135deg, ${product.accent}, #6E3AFF)`,
          borderRadius: 100,
          fontSize: 11,
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#fff',
          whiteSpace: 'nowrap',
        }}>
          Highest Trust
        </div>
      )}

      <div style={{
        width: 48, height: 48,
        borderRadius: 14,
        background: `${product.accent}18`,
        border: `1px solid ${product.accent}30`,
        color: product.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20,
        flexShrink: 0,
      }}>
        {product.icon}
      </div>

      <div style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 19,
        fontWeight: 700,
        color: '#F1F5F9',
        letterSpacing: '-0.02em',
        marginBottom: 8,
      }}>
        {product.name}
      </div>

      <div style={{
        fontSize: 14,
        color: '#64748B',
        lineHeight: 1.5,
        marginBottom: 28,
        flexGrow: 1,
      }}>
        {product.tagline}
      </div>

      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 20,
      }}>
        <div style={{
          fontSize: 12,
          color: '#475569',
          fontWeight: 500,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: 6,
        }}>
          Starting from
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            color: product.accent,
            lineHeight: 1,
          }}>
            {product.price}
          </span>
          <span style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>
            {product.unit}
          </span>
        </div>
      </div>

      <button
        id={`product-cta-${product.id}`}
        style={{
          marginTop: 24,
          width: '100%',
          padding: '12px 20px',
          borderRadius: 11,
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: 14,
          cursor: 'pointer',
          transition: 'all 0.22s',
          border: product.highlight ? 'none' : `1px solid ${product.accent}35`,
          background: product.highlight
            ? `linear-gradient(135deg, ${product.accent}, #6E3AFF)`
            : 'transparent',
          color: product.highlight ? '#fff' : product.accent,
          letterSpacing: '-0.01em',
        }}
        onMouseEnter={(e) => {
          if (!product.highlight) {
            e.currentTarget.style.background = `${product.accent}12`
            e.currentTarget.style.borderColor = `${product.accent}70`
          } else {
            e.currentTarget.style.opacity = '0.85'
          }
        }}
        onMouseLeave={(e) => {
          if (!product.highlight) {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = `${product.accent}35`
          } else {
            e.currentTarget.style.opacity = '1'
          }
        }}
      >
        Get started
      </button>
    </motion.div>
  )
}

export default function Pricing() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" style={{ padding: '120px 32px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-label" style={{ marginBottom: 20, display: 'inline-flex' }}>
            Pricing
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: '#F1F5F9',
              marginTop: 20,
              marginBottom: 16,
            }}
          >
            Pay for what you use.
          </h2>
          <p style={{ fontSize: 17, color: '#64748B', maxWidth: 480, margin: '0 auto', lineHeight: 1.65 }}>
            No monthly commitments. No minimums. Buy bandwidth or time when you need it.
          </p>
        </motion.div>

        <div
          className="pricing-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 16,
          }}
        >
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            marginTop: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>
            Accepted payment methods:
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {PAYMENT_OPTIONS.map((p) => (
              <div
                key={p.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '7px 14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 8,
                  color: '#94A3B8',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {p.icon}
                {p.label}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748B' }}>
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#6E3AFF" strokeWidth={2.5}>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Privacy-first payments accepted
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .pricing-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .pricing-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .pricing-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
