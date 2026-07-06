import { motion } from 'framer-motion'
import { useRef } from 'react'

const COMPANIES = [
  'Cloudflare', 'Shopify', 'Stripe', 'Notion', 'Linear',
  'Vercel', 'Figma', 'Supabase', 'Planetscale', 'Railway',
]

export default function SocialProof() {
  const ref = useRef()

  return (
    <section
      style={{
        padding: '60px 32px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(90deg, #080A0F, transparent)',
          zIndex: 2, pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(-90deg, #080A0F, transparent)',
          zIndex: 2, pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          marginBottom: 40,
          fontSize: 13,
          color: '#475569',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Trusted by engineering teams at
      </motion.div>

      <div
        style={{
          display: 'flex',
          gap: 0,
          overflow: 'hidden',
        }}
      >
        <motion.div
          animate={{ x: [0, -50 * COMPANIES.length] }}
          transition={{ duration: COMPANIES.length * 3.5, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: 0, flexShrink: 0 }}
        >
          {[...COMPANIES, ...COMPANIES].map((name, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                padding: '10px 36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRight: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.15)',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                transition: 'color 0.2s',
              }}>
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
