import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function PolicySection({ title, children }) {
  return (
    <section style={{ marginBottom: 56 }}>
      <h2 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: '-0.03em',
        color: '#F1F5F9',
        marginBottom: 16,
        paddingBottom: 12,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function P({ children }) {
  return (
    <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.8, marginBottom: 16 }}>
      {children}
    </p>
  )
}

function Ul({ items }) {
  return (
    <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 8 }}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ minHeight: '100vh', paddingTop: 84 }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label" style={{ marginBottom: 20, display: 'inline-flex' }}>
            Legal
          </span>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(30px, 4vw, 44px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            color: '#F1F5F9',
            marginTop: 16,
            marginBottom: 12,
          }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 14, color: '#475569', marginBottom: 48, fontFamily: "'Inter', sans-serif" }}>
            Last updated: 1 July 2025 &nbsp;·&nbsp; Effective: 1 July 2025
          </p>

          <PolicySection title="1. Who We Are">
            <P>
              NexusProxy ("<strong style={{ color: '#94A3B8' }}>we</strong>", "<strong style={{ color: '#94A3B8' }}>us</strong>", or "<strong style={{ color: '#94A3B8' }}>NexusProxy</strong>") operates the proxy infrastructure and dashboard available at nexusproxy.io. This Privacy Policy explains what personal data we collect, why we collect it, and what rights you have over it.
            </P>
          </PolicySection>

          <PolicySection title="2. Data We Collect">
            <P>We collect only what is necessary to provide the service:</P>
            <Ul items={[
              'Account data: email address, username, and hashed password you provide at registration.',
              'Billing data: payment method tokens processed by our payment processor (we never see raw card numbers). For crypto payments, only the wallet transaction ID is retained.',
              'Usage data: bandwidth consumed per session, timestamps of connections, and the proxy pool used. We do not log destination URLs, request bodies, or response content.',
              'Technical data: IP address of your client at login, browser user-agent string, and session cookies necessary for authentication.',
            ]} />
          </PolicySection>

          <PolicySection title="3. Zero-Log Proxy Traffic">
            <P>
              Our proxy infrastructure operates on a strict zero-log basis for request-level data. We do not store, inspect, or share the URLs you access, the content of requests, or the content of responses. This is enforced at the infrastructure level and verified periodically by an independent third-party auditor.
            </P>
            <P>
              The only operational data retained at the traffic layer is aggregate byte-count per user per session interval, used exclusively for billing and quota enforcement.
            </P>
          </PolicySection>

          <PolicySection title="4. How We Use Your Data">
            <Ul items={[
              'To provide, maintain, and improve the NexusProxy service.',
              'To process payments and enforce bandwidth quotas.',
              'To send transactional emails (account confirmation, password reset, billing receipts). We do not send unsolicited marketing without your explicit consent.',
              'To detect and prevent abuse, fraud, and violations of our Acceptable Use Policy.',
              'To comply with applicable legal obligations.',
            ]} />
          </PolicySection>

          <PolicySection title="5. Data Sharing">
            <P>We do not sell your personal data. We share it only with:</P>
            <Ul items={[
              'Payment processors (Stripe, CoinGate) — solely to complete transactions.',
              'Infrastructure providers (hosting, CDN) — under strict data processing agreements.',
              'Legal authorities — only when required by a valid court order or applicable law, and only to the extent required.',
            ]} />
          </PolicySection>

          <PolicySection title="6. Data Retention">
            <P>
              Account data is retained for the duration of your account. If you close your account, your personal data is deleted within 30 days, except where retention is required by law (e.g., financial records, up to 7 years).
            </P>
            <P>
              Usage metadata (aggregate byte counts) is retained for 12 months for billing dispute resolution, then permanently deleted.
            </P>
          </PolicySection>

          <PolicySection title="7. Your Rights">
            <P>Depending on your jurisdiction, you may have the right to:</P>
            <Ul items={[
              'Access a copy of the personal data we hold about you.',
              'Correct inaccurate or incomplete data.',
              'Request deletion of your personal data ("right to erasure").',
              'Restrict or object to processing in certain circumstances.',
              'Data portability — receive your data in a machine-readable format.',
            ]} />
            <P>
              To exercise any of these rights, email <strong style={{ color: '#9B72FF' }}>privacy@nexusproxy.io</strong>. We respond within 30 days.
            </P>
          </PolicySection>

          <PolicySection title="8. Cookies">
            <P>
              We use only essential session cookies required to keep you signed in. We do not use tracking cookies, advertising pixels, or third-party analytics that collect personal data.
            </P>
          </PolicySection>

          <PolicySection title="9. Security">
            <P>
              All data in transit is encrypted with TLS 1.2+. Passwords are stored using bcrypt. Access to production systems is restricted to authorized personnel via hardware key authentication. We undergo annual penetration testing.
            </P>
          </PolicySection>

          <PolicySection title="10. Changes to This Policy">
            <P>
              We may update this policy. If changes are material, we will notify you by email at least 14 days before they take effect. The "Last updated" date at the top of this page always reflects the current version.
            </P>
          </PolicySection>

          <PolicySection title="11. Contact">
            <P>
              Questions about this policy: <strong style={{ color: '#9B72FF' }}>privacy@nexusproxy.io</strong>
              <br />
              Registered address: NexusProxy Ltd., 71–75 Shelton Street, London, WC2H 9JQ, United Kingdom.
            </P>
          </PolicySection>

          <div style={{
            marginTop: 48,
            padding: '20px 24px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 14,
            display: 'flex',
            gap: 24,
            flexWrap: 'wrap',
          }}>
            <Link to="/terms" style={{ fontSize: 14, color: '#6E3AFF', textDecoration: 'none', fontWeight: 600 }}>
              Terms of Service →
            </Link>
            <Link to="/docs" style={{ fontSize: 14, color: '#64748B', textDecoration: 'none' }}>
              Documentation
            </Link>
            <Link to="/" style={{ fontSize: 14, color: '#64748B', textDecoration: 'none' }}>
              Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
