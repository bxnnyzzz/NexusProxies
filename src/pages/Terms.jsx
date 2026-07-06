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

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p style={{ fontSize: 14, color: '#475569', marginBottom: 48, fontFamily: "'Inter', sans-serif" }}>
            Last updated: 1 July 2025 &nbsp;·&nbsp; Effective: 1 July 2025
          </p>

          <PolicySection title="1. Acceptance">
            <P>
              By creating an account or using NexusProxy infrastructure (the "<strong style={{ color: '#94A3B8' }}>Service</strong>"), you agree to these Terms. If you are using the Service on behalf of an organisation, you represent that you have authority to bind that organisation to these Terms.
            </P>
            <P>
              You must be at least 18 years old to use the Service.
            </P>
          </PolicySection>

          <PolicySection title="2. The Service">
            <P>
              NexusProxy provides proxy infrastructure — residential, mobile, datacenter, and ISP IP pools — accessible via the HTTP, HTTPS, and SOCKS5 protocols. We provide the Service "as-is" to the extent permitted by law, and reserve the right to modify, suspend, or discontinue features with reasonable notice.
            </P>
          </PolicySection>

          <PolicySection title="3. Acceptable Use">
            <P>You may use the Service only for lawful purposes. The following uses are strictly prohibited:</P>
            <Ul items={[
              'Accessing computer systems or networks without authorization (hacking, credential stuffing, etc.).',
              'Distributing malware, phishing content, or spam.',
              'Violating applicable data protection laws, including unauthorized collection of personal data.',
              'Engaging in activities that infringe the intellectual property rights of others.',
              'Bypassing geographic restrictions imposed by streaming services or platforms in violation of their terms.',
              'Using the Service in any jurisdiction where proxy use is illegal.',
              'Reselling or sub-licensing access to the Service without our written consent.',
              'Taxing the network in a way that degrades service for other users (sustained > 1 Gbps without a dedicated plan).',
            ]} />
            <P>
              We reserve the right to suspend or terminate accounts that violate this policy without notice or refund.
            </P>
          </PolicySection>

          <PolicySection title="4. Accounts and Security">
            <P>
              You are responsible for maintaining the confidentiality of your credentials. All activity under your account is your responsibility. Notify us immediately at <strong style={{ color: '#9B72FF' }}>security@nexusproxy.io</strong> if you suspect unauthorized access.
            </P>
            <P>
              You must provide accurate information at registration. Accounts created with false information may be terminated.
            </P>
          </PolicySection>

          <PolicySection title="5. Billing and Payments">
            <Ul items={[
              'Bandwidth and time-based plans are prepaid. Unused credit does not expire for 12 months from purchase.',
              'All prices are in USD and exclusive of applicable taxes, which are your responsibility.',
              'Refunds are issued at our sole discretion within 48 hours of purchase, provided less than 10% of the purchased bandwidth has been used.',
              'Chargebacks initiated without contacting support first will result in immediate account suspension.',
              'Crypto payments are final and non-refundable once confirmed on-chain.',
            ]} />
          </PolicySection>

          <PolicySection title="6. Service Level">
            <P>
              We target 99.9% monthly gateway availability. Scheduled maintenance is announced at least 24 hours in advance. Downtime caused by factors outside our reasonable control (force majeure, upstream provider outages) does not count toward SLA calculations.
            </P>
            <P>
              Enterprise plans with a signed SLA addendum are governed by the terms in that addendum where they conflict with these Terms.
            </P>
          </PolicySection>

          <PolicySection title="7. Intellectual Property">
            <P>
              NexusProxy and its licensors retain all rights to the Service, software, branding, and documentation. These Terms do not grant you any rights to our trademarks or patents. You retain ownership of any content you transmit through the Service.
            </P>
          </PolicySection>

          <PolicySection title="8. Limitation of Liability">
            <P>
              To the fullest extent permitted by applicable law, NexusProxy shall not be liable for indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, or data, arising from your use of the Service, even if we have been advised of the possibility of such damages.
            </P>
            <P>
              Our total aggregate liability for any claim arising from these Terms shall not exceed the amount you paid us in the 30 days preceding the claim.
            </P>
          </PolicySection>

          <PolicySection title="9. Indemnification">
            <P>
              You agree to indemnify and hold NexusProxy, its officers, employees, and partners harmless from any claims, damages, or expenses (including legal fees) arising out of your use of the Service, your violation of these Terms, or your violation of any third-party rights.
            </P>
          </PolicySection>

          <PolicySection title="10. Termination">
            <P>
              Either party may terminate the account at any time. On termination, your access to the Service ceases immediately. Prepaid unused credit may be refunded at our discretion if the termination is not due to a breach of these Terms.
            </P>
          </PolicySection>

          <PolicySection title="11. Governing Law">
            <P>
              These Terms are governed by the laws of England and Wales, without regard to conflict-of-law principles. Any dispute shall be subject to the exclusive jurisdiction of the courts of London, UK, unless mandatory consumer protection laws in your jurisdiction provide otherwise.
            </P>
          </PolicySection>

          <PolicySection title="12. Changes">
            <P>
              We may update these Terms. Material changes are communicated by email at least 14 days before taking effect. Continued use after the effective date constitutes acceptance of the updated Terms.
            </P>
          </PolicySection>

          <PolicySection title="13. Contact">
            <P>
              Legal inquiries: <strong style={{ color: '#9B72FF' }}>legal@nexusproxy.io</strong>
              <br />
              NexusProxy Ltd., 71–75 Shelton Street, London, WC2H 9JQ, United Kingdom.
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
            <Link to="/privacy" style={{ fontSize: 14, color: '#6E3AFF', textDecoration: 'none', fontWeight: 600 }}>
              Privacy Policy →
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
