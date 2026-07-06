import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGlobe, FiLock, FiZap, FiRefreshCw, FiServer, FiBarChart2 } from 'react-icons/fi'

const FEATURES = [
  {
    id: 'f1',
    icon: <FiGlobe size={22} />,
    title: 'Global Residential Pool',
    description: '185M+ IPs sourced from real devices across 195 countries. Rotate by city, ASN, or carrier with sub-session precision.',
    accent: '#E63946',
    size: 'large',
  },
  {
    id: 'f2',
    icon: <FiZap size={22} />,
    title: 'Sub-40ms Routing',
    description: 'Edge-optimized routing infrastructure. Your requests hit the target node in under 40ms median.',
    accent: '#C1121F',
    size: 'small',
  },
  {
    id: 'f3',
    icon: <FiLock size={22} />,
    title: 'Zero-Log Architecture',
    description: 'We never store request payloads, destination URLs, or returned content. Verified by third-party audit.',
    accent: '#FF8C96',
    size: 'small',
  },
  {
    id: 'f4',
    icon: <FiRefreshCw size={22} />,
    title: 'Smart Rotation Engine',
    description: 'Session-locked or per-request — the engine picks the healthiest IP for your target automatically.',
    accent: '#E63946',
    size: 'small',
  },
  {
    id: 'f5',
    icon: <FiServer size={22} />,
    title: 'Datacenter & ISP Blended',
    description: 'Mix residential, datacenter, and ISP proxies in a single endpoint. One integration, full coverage.',
    accent: '#C1121F',
    size: 'small',
  },
  {
    id: 'f6',
    icon: <FiBarChart2 size={22} />,
    title: 'Real-Time Analytics',
    description: 'Live request throughput, success rates per target domain, and per-IP health heatmaps in your dashboard.',
    accent: '#FF8C96',
    size: 'large',
  },
]

function FeatureCard({ feature, index }) {
  const cardRef = useRef(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false })

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setMouse((prev) => ({ ...prev, active: false }))
  }

  const isLarge = feature.size === 'large'

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        gridColumn: isLarge ? 'span 2' : 'span 1',
        position: 'relative',
        borderRadius: 20,
        padding: isLarge ? '36px 40px' : '30px 32px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s, background 0.3s',
      }}
      whileHover={{
        background: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.14)',
        y: -4,
        transition: { duration: 0.25 },
      }}
      id={`feature-card-${feature.id}`}
    >
      {mouse.active && (
        <div
          style={{
            position: 'absolute',
            borderRadius: '50%',
            width: 280,
            height: 280,
            top: mouse.y - 140,
            left: mouse.x - 140,
            background: `radial-gradient(circle, ${feature.accent}18 0%, transparent 70%)`,
            pointerEvents: 'none',
            transition: 'opacity 0.15s',
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius: 21,
          background: `linear-gradient(135deg, ${feature.accent}22, transparent 60%)`,
          opacity: mouse.active ? 1 : 0,
          transition: 'opacity 0.35s',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 48,
          height: 48,
          borderRadius: 14,
          background: `${feature.accent}18`,
          border: `1px solid ${feature.accent}30`,
          color: feature.accent,
          marginBottom: 20,
          position: 'relative',
          zIndex: 1,
          transition: 'background 0.3s, transform 0.3s',
        }}
      >
        {feature.icon}
      </div>

      <h3
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: isLarge ? 22 : 18,
          fontWeight: 700,
          color: '#F1F5F9',
          marginBottom: 12,
          letterSpacing: '-0.02em',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {feature.title}
      </h3>

      <p
        style={{
          fontSize: 15,
          color: '#64748B',
          lineHeight: 1.65,
          maxWidth: isLarge ? 460 : '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {feature.description}
      </p>

      {isLarge && (
        <div
          style={{
            position: 'absolute',
            right: -20,
            bottom: -20,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${feature.accent}10 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" style={{ padding: '120px 32px', maxWidth: 1280, margin: '0 auto' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: 72 }}
      >
        <span className="section-label" style={{ marginBottom: 20, display: 'inline-flex' }}>
          Why NexusProxy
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
          Built for scale,<br />designed for reliability.
        </h2>
        <p style={{ fontSize: 17, color: '#64748B', maxWidth: 520, margin: '0 auto', lineHeight: 1.65 }}>
          Every component in our stack exists to keep your operations fast and uninterrupted — not as a checkbox.
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
        className="features-grid"
      >
        {FEATURES.map((feature, i) => (
          <FeatureCard key={feature.id} feature={feature} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .features-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .features-grid > div[style*="span 2"] { grid-column: span 2 !important; }
        }
        @media (max-width: 600px) {
          .features-grid { grid-template-columns: 1fr !important; }
          .features-grid > div[style*="span 2"] { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  )
}
