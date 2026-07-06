import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

export default function CTA() {
  return (
    <section style={{ padding: '120px 32px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderRadius: 32,
            padding: '72px 64px',
            textAlign: 'center',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: 0, left: '50%',
            transform: 'translateX(-50%)',
            width: '80%',
            height: '60%',
            background: 'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(110,58,255,0.15) 0%, rgba(255,58,140,0.06) 50%, transparent 75%)',
            pointerEvents: 'none',
          }} />

          <div style={{
            position: 'absolute', bottom: -40, right: -40,
            width: 280, height: 280,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(58,244,255,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: '#F1F5F9',
                marginBottom: 20,
                lineHeight: 1.1,
              }}
            >
              Start routing smarter
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #6E3AFF 0%, #FF3A8C 60%, #3AF4FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                in 60 seconds.
              </span>
            </div>
            <p style={{
              fontSize: 17,
              color: '#64748B',
              maxWidth: 460,
              margin: '0 auto 40px',
              lineHeight: 1.65,
            }}>
              No contracts, no minimums, no setup fees. Connect your first request and see the difference.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: '14px 36px' }} id="cta-main-action">
                Create free account
                <FiArrowRight size={17} />
              </button>
              <button className="btn-outline" style={{ fontSize: 16, padding: '14px 36px' }} id="cta-talk-to-sales">
                Talk to sales
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
