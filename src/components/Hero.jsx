import { useRef, Suspense } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiShield, FiZap } from 'react-icons/fi'
import HeroCanvas from './HeroCanvas'

const STATS = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '185M+', label: 'Residential IPs' },
  { value: '<40ms', label: 'Avg Latency' },
  { value: '195+', label: 'Countries' },
]

const TRUST_BADGES = [
  { icon: <FiShield size={13} />, text: 'SOC 2 Type II' },
  { icon: <FiZap size={13} />, text: 'GDPR Compliant' },
]

export default function Hero() {
  const mouseRef = useRef([0, 0])

  const handleMouseMove = (e) => {
    mouseRef.current = [e.clientX, e.clientY]
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        paddingTop: 100,
        paddingBottom: 0,
        overflow: 'hidden',
      }}
      id="hero"
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(230,57,70,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
        maskImage: 'radial-gradient(ellipse 100% 60% at 50% 0%, black 0%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 100% 60% at 50% 0%, black 0%, transparent 80%)',
      }} />

      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 32px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            alignItems: 'center',
            minHeight: 'calc(100vh - 200px)',
          }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ marginBottom: 24 }}
            >
              <span className="section-label">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E63946', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                Network Infrastructure
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(42px, 5.5vw, 76px)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: '#F5F0EB',
                marginBottom: 24,
              }}
            >
              Route the web
              <br />
              <span className="gradient-text">on your terms.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{
                fontSize: 18,
                color: '#6E6A66',
                lineHeight: 1.7,
                maxWidth: 480,
                marginBottom: 40,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              185M+ ethically-sourced residential IPs across 195 countries.
              Built for teams that move fast and can't afford downtime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}
            >
              <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} id="hero-cta-primary">
                Start free trial
                <FiArrowRight size={17} />
              </button>
              <button className="btn-outline" style={{ fontSize: 16, padding: '14px 32px' }} id="hero-cta-secondary">
                View pricing
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}
            >
              {TRUST_BADGES.map((badge) => (
                <div key={badge.text} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  color: '#6E6A66', fontSize: 13, fontWeight: 500,
                }}>
                  <span style={{ color: '#E63946' }}>{badge.icon}</span>
                  {badge.text}
                </div>
              ))}
              <div style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ color: '#6E6A66', fontSize: 13 }}>No credit card required</div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hero-canvas-col"
            style={{
              height: 520,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(230,57,70,0.1) 0%, rgba(193,18,31,0.05) 50%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }} />

            <Suspense fallback={null}>
              <HeroCanvas mouseRef={mouseRef} />
            </Suspense>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 1,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.07)',
            marginBottom: 0,
          }}
          className="stats-bar"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: '22px 24px',
                textAlign: 'center',
                background: 'rgba(12,12,14,0.7)',
                backdropFilter: 'blur(20px)',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}
            >
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                background: 'linear-gradient(135deg, #FF8C96, #E63946)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: 4,
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 12, color: '#6E6A66', fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 900px) {
          .hero-canvas-col { display: none !important; }
          .hero-grid { grid-template-columns: 1fr !important; min-height: auto !important; padding-top: 40px; }
          .stats-bar { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-bar { grid-template-columns: repeat(2, 1fr) !important; }
          #hero { padding-left: 16px !important; padding-right: 16px !important; }
          .hero-grid { gap: 24px !important; }
        }
      `}</style>
    </section>
  )
}
