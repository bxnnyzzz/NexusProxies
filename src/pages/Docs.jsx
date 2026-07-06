import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiZap, FiGlobe, FiLock, FiTerminal, FiCopy, FiCheck, FiChevronRight } from 'react-icons/fi'

const SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: <FiZap size={15} /> },
  { id: 'quickstart', label: 'Quick Start', icon: <FiTerminal size={15} /> },
  { id: 'authentication', label: 'Authentication', icon: <FiLock size={15} /> },
  { id: 'endpoints', label: 'Endpoints', icon: <FiGlobe size={15} /> },
  { id: 'rotation', label: 'IP Rotation', icon: <FiCode size={15} /> },
  { id: 'targeting', label: 'Geo Targeting', icon: <FiGlobe size={15} /> },
  { id: 'errors', label: 'Error Codes', icon: <FiCode size={15} /> },
]

function CodeBlock({ code, language = 'bash' }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      position: 'relative',
      borderRadius: 12,
      background: 'rgba(0,0,0,0.5)',
      border: '1px solid rgba(255,255,255,0.08)',
      overflow: 'hidden',
      marginBottom: 24,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <span style={{ fontSize: 12, color: '#475569', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, letterSpacing: '0.04em' }}>
          {language}
        </span>
        <button
          onClick={copy}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', cursor: 'pointer',
            color: copied ? '#6E3AFF' : '#64748B', fontSize: 12,
            fontFamily: "'Inter', sans-serif", transition: 'color 0.2s',
          }}
        >
          {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre style={{
        margin: 0, padding: '20px',
        fontSize: 13, lineHeight: 1.7,
        color: '#94A3B8',
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
        overflowX: 'auto',
        whiteSpace: 'pre',
      }}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} style={{ marginBottom: 72, scrollMarginTop: 100 }}>
      <h2 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 26,
        fontWeight: 700,
        letterSpacing: '-0.03em',
        color: '#F1F5F9',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Param({ name, type, required, description }) {
  return (
    <div style={{
      padding: '14px 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: 16,
    }}
    className="param-row"
    >
      <div>
        <span style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: 13,
          color: '#9B72FF',
          fontWeight: 600,
        }}>
          {name}
        </span>
        <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
          <span style={{
            padding: '2px 8px', borderRadius: 4,
            background: 'rgba(58,244,255,0.08)',
            border: '1px solid rgba(58,244,255,0.2)',
            fontSize: 11, color: '#3AF4FF',
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
          }}>
            {type}
          </span>
          {required && (
            <span style={{
              padding: '2px 8px', borderRadius: 4,
              background: 'rgba(255,58,140,0.08)',
              border: '1px solid rgba(255,58,140,0.2)',
              fontSize: 11, color: '#FF3A8C',
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
            }}>
              required
            </span>
          )}
        </div>
      </div>
      <p style={{ fontSize: 14, color: '#64748B', margin: 0, lineHeight: 1.6 }}>
        {description}
      </p>
    </div>
  )
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    window.scrollTo(0, 0)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-20% 0% -70% 0%' }
    )
    SIDEBAR.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: 84 }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '40px 32px',
        display: 'grid',
        gridTemplateColumns: '240px 1fr',
        gap: 56,
        alignItems: 'start',
      }}
      className="docs-layout"
      >
        <aside
          className="docs-sidebar"
          style={{
            position: 'sticky',
            top: 100,
          }}
        >
          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 16,
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#475569',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: 16,
            }}>
              Contents
            </div>
            {SIDEBAR.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '9px 12px',
                  background: activeSection === id ? 'rgba(110,58,255,0.12)' : 'none',
                  border: 'none',
                  borderRadius: 8,
                  color: activeSection === id ? '#9B72FF' : '#64748B',
                  fontSize: 14, fontWeight: activeSection === id ? 600 : 400,
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.18s',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: 2,
                }}
                onMouseEnter={(e) => { if (activeSection !== id) { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' } }}
                onMouseLeave={(e) => { if (activeSection !== id) { e.currentTarget.style.color = '#64748B'; e.currentTarget.style.background = 'none' } }}
              >
                <span style={{ opacity: 0.7, flexShrink: 0 }}>{icon}</span>
                {label}
                {activeSection === id && <FiChevronRight size={12} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
              </button>
            ))}
          </div>
        </aside>

        <article>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: 48 }}>
              <span className="section-label" style={{ marginBottom: 16, display: 'inline-flex' }}>
                Documentation
              </span>
              <h1 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(32px, 4vw, 48px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: '#F1F5F9',
                marginTop: 16,
                marginBottom: 12,
              }}>
                NexusProxy API Reference
              </h1>
              <p style={{ fontSize: 17, color: '#64748B', lineHeight: 1.7, maxWidth: 560 }}>
                Everything you need to integrate residential, mobile, and datacenter proxies into your application.
              </p>
            </div>

            <Section id="overview" title="Overview">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 20 }}>
                NexusProxy provides an HTTP/HTTPS and SOCKS5 proxy gateway. All traffic is routed through our pool
                via standard proxy protocols — no custom SDK required. Authenticate using your credentials in the
                proxy URL or via the <code style={{ fontFamily: 'monospace', color: '#9B72FF', background: 'rgba(110,58,255,0.1)', padding: '1px 6px', borderRadius: 4 }}>Proxy-Authorization</code> header.
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                marginBottom: 24,
              }}
              className="overview-cards"
              >
                {[
                  { label: 'Base Host', value: 'gate.nexusproxy.io' },
                  { label: 'HTTP Port', value: '8080' },
                  { label: 'SOCKS5 Port', value: '1080' },
                ].map((item) => (
                  <div key={item.label} style={{
                    padding: '16px 20px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 12,
                  }}>
                    <div style={{ fontSize: 11, color: '#475569', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>{item.label}</div>
                    <div style={{ fontFamily: 'monospace', color: '#9B72FF', fontSize: 15, fontWeight: 600 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="quickstart" title="Quick Start">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 20 }}>
                Make your first authenticated request in under a minute.
              </p>
              <CodeBlock language="curl" code={`# HTTP proxy — residential
curl -x "http://USERNAME:PASSWORD@gate.nexusproxy.io:8080" \\
     https://httpbin.org/ip

# SOCKS5 — mobile
curl --socks5 "gate.nexusproxy.io:1080" \\
     -U "USERNAME:PASSWORD" \\
     https://httpbin.org/ip`} />

              <CodeBlock language="python" code={`import httpx

proxies = {
    "http://":  "http://USERNAME:PASSWORD@gate.nexusproxy.io:8080",
    "https://": "http://USERNAME:PASSWORD@gate.nexusproxy.io:8080",
}

with httpx.Client(proxies=proxies) as client:
    r = client.get("https://httpbin.org/ip")
    print(r.json())  # {"origin": "123.45.67.89"}`} />

              <CodeBlock language="node" code={`import { ProxyAgent } from 'undici'

const agent = new ProxyAgent(
  'http://USERNAME:PASSWORD@gate.nexusproxy.io:8080'
)

const res = await fetch('https://httpbin.org/ip', { dispatcher: agent })
console.log(await res.json()) // { origin: "123.45.67.89" }`} />
            </Section>

            <Section id="authentication" title="Authentication">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 24 }}>
                Every request must include your account credentials. There are two supported methods:
              </p>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: '#F1F5F9', marginBottom: 12, letterSpacing: '-0.02em' }}>
                Inline credentials (recommended)
              </h3>
              <CodeBlock language="format" code={`http://USERNAME:PASSWORD@gate.nexusproxy.io:8080`} />
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: '#F1F5F9', marginBottom: 12, letterSpacing: '-0.02em' }}>
                Proxy-Authorization header
              </h3>
              <CodeBlock language="http" code={`CONNECT httpbin.org:443 HTTP/1.1
Host: httpbin.org:443
Proxy-Authorization: Basic BASE64(USERNAME:PASSWORD)`} />

              <div style={{
                padding: '16px 20px',
                background: 'rgba(110,58,255,0.06)',
                border: '1px solid rgba(110,58,255,0.2)',
                borderRadius: 12,
                marginTop: 8,
              }}>
                <p style={{ fontSize: 14, color: '#94A3B8', margin: 0, lineHeight: 1.65 }}>
                  <strong style={{ color: '#9B72FF' }}>Tip:</strong> Your username and password are available in the dashboard under <strong style={{ color: '#F1F5F9' }}>Settings → Credentials</strong>. Sub-users can be created with per-pool bandwidth limits.
                </p>
              </div>
            </Section>

            <Section id="endpoints" title="Endpoints">
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%', borderCollapse: 'collapse', fontSize: 14,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      {['Pool', 'Host', 'HTTP Port', 'SOCKS5 Port'].map((h) => (
                        <th key={h} style={{
                          padding: '10px 16px', textAlign: 'left',
                          fontSize: 12, fontWeight: 700, color: '#475569',
                          letterSpacing: '0.06em', textTransform: 'uppercase',
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Residential', 'resi.nexusproxy.io', '8080', '1080'],
                      ['Mobile', 'mobile.nexusproxy.io', '8080', '1080'],
                      ['Datacenter', 'dc.nexusproxy.io', '8080', '1080'],
                      ['ISP / Static', 'isp.nexusproxy.io', '8080', '1080'],
                    ].map(([pool, host, http, socks]) => (
                      <tr key={pool} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td style={{ padding: '14px 16px', color: '#9B72FF', fontWeight: 600 }}>{pool}</td>
                        <td style={{ padding: '14px 16px' }}><code style={{ fontFamily: 'monospace', color: '#94A3B8' }}>{host}</code></td>
                        <td style={{ padding: '14px 16px', color: '#64748B' }}>{http}</td>
                        <td style={{ padding: '14px 16px', color: '#64748B' }}>{socks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Section id="rotation" title="IP Rotation">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 20 }}>
                Control rotation by appending session parameters to your username.
              </p>
              <div style={{ marginBottom: 8 }}>
                <Param name="session" type="string" description="Use a fixed session token to keep the same IP across requests. Omit for per-request rotation." />
                <Param name="session_duration" type="integer" description="How long (in minutes) to hold a session IP. Range: 1–30. Default: 10." />
              </div>
              <CodeBlock language="curl" code={`# Sticky session — same IP for up to 10 minutes
curl -x "http://USERNAME-session-abc123:PASSWORD@resi.nexusproxy.io:8080" \\
     https://httpbin.org/ip

# Per-request rotation — new IP on every connection
curl -x "http://USERNAME:PASSWORD@resi.nexusproxy.io:8080" \\
     https://httpbin.org/ip`} />
            </Section>

            <Section id="targeting" title="Geo Targeting">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 20 }}>
                Append targeting parameters to your username using dashes.
              </p>
              <div style={{ marginBottom: 16 }}>
                <Param name="country" type="string" required description="ISO 3166-1 alpha-2 country code. Example: us, de, jp" />
                <Param name="city" type="string" description="City name (lowercase, URL-encoded). Example: new_york, london" />
                <Param name="state" type="string" description="US state or region code. Example: ny, ca" />
                <Param name="asn" type="integer" description="Target a specific Autonomous System Number (ASN). Example: 7922" />
              </div>
              <CodeBlock language="curl" code={`# Target Germany
curl -x "http://USERNAME-country-de:PASSWORD@resi.nexusproxy.io:8080" \\
     https://httpbin.org/ip

# Target New York city + sticky session
curl -x "http://USERNAME-country-us-city-new_york-session-xyz:PASSWORD@resi.nexusproxy.io:8080" \\
     https://httpbin.org/ip`} />
            </Section>

            <Section id="errors" title="Error Codes">
              <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 20 }}>
                NexusProxy returns standard HTTP proxy status codes.
              </p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, fontFamily: "'Inter', sans-serif" }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      {['Code', 'Meaning', 'Resolution'].map((h) => (
                        <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: "'Space Grotesk', sans-serif" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['407', 'Authentication required', 'Check your username and password.'],
                      ['429', 'Rate limit exceeded', 'Reduce request concurrency or upgrade your plan.'],
                      ['503', 'No available IPs', 'Broaden your targeting parameters.'],
                      ['504', 'Upstream timeout', 'Retry with a different session or target.'],
                      ['599', 'Bandwidth exhausted', 'Top up your balance in the dashboard.'],
                    ].map(([code, meaning, resolution]) => (
                      <tr key={code} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ fontFamily: 'monospace', color: '#FF3A8C', fontWeight: 700, fontSize: 14 }}>{code}</span>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#94A3B8' }}>{meaning}</td>
                        <td style={{ padding: '14px 16px', color: '#64748B' }}>{resolution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>
          </motion.div>
        </article>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .docs-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
          .docs-sidebar { position: static !important; }
          .overview-cards { grid-template-columns: 1fr !important; }
          .param-row { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .overview-cards { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
