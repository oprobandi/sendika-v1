import { C } from '../constants/colors.js';
import { TRUST_ITEMS } from '../constants/data.js';

// ADR-005: Security & trust section is non-negotiable for Kenyan fintech.
// Kenyans have been burned by fly-by-night crypto operators and failed fintechs.
// This section directly addresses the unspoken question: "Can I trust this with my family's money?"
export default function TrustSection() {
  return (
    <section id="security" style={{ background: C.forest, padding: '100px 6vw', position: 'relative', overflow: 'hidden' }}>
      {/* Background texture */}
      <div style={{ position: 'absolute', top: '-20%', right: '-5%', width: '40%', height: '140%', background: 'radial-gradient(ellipse, rgba(212,168,67,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1180, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ marginBottom: 56, maxWidth: 560 }}>
          <p className="eyebrow" style={{ color: C.gold, marginBottom: 12 }}>Trust & Security</p>
          <h2 className="cormorant" style={{ fontSize: 'clamp(26px,3.8vw,46px)', fontWeight: 800, color: C.white, lineHeight: 1.12, marginBottom: 16 }}>
            Your family's money<br />
            <em style={{ color: C.gold }}>deserves a real institution</em>
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, fontFamily: "'Outfit', sans-serif" }}>
            We know Kenya has been burned by grey-zone operators, crypto scams, and fintechs that disappeared overnight. Sendika is built differently — with regulatory oversight, insured funds, and human support you can actually reach.
          </p>
        </div>

        {/* Trust grid */}
        <div className="trust-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {TRUST_ITEMS.map(item => (
            <div key={item.title} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 18, padding: '1.6rem',
              transition: 'background 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              <div style={{ fontSize: 26, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: C.white, marginBottom: 8 }}>{item.title}</h4>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontFamily: "'Outfit', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Dispute / support callout bar */}
        <div style={{
          marginTop: 40, background: 'rgba(212,168,67,0.1)',
          border: '1px solid rgba(212,168,67,0.22)',
          borderRadius: 14, padding: '18px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 14,
        }}>
          <div>
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: C.goldLight, marginBottom: 4 }}>
              Problem with a transaction?
            </p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', fontFamily: "'Outfit', sans-serif" }}>
              WhatsApp <strong style={{ color: 'white' }}>+254 700 000 000</strong> · Toll-free <strong style={{ color: 'white' }}>0800 723 454</strong> · Mon–Sat 7am–10pm EAT
            </p>
          </div>
          <a href="mailto:support@sendika.io" style={{
            display: 'inline-block', padding: '10px 20px',
            background: 'rgba(212,168,67,0.2)', border: '1px solid rgba(212,168,67,0.35)',
            borderRadius: 9, color: C.goldLight, fontFamily: "'Syne', sans-serif",
            fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'background 0.2s',
          }}>
            Email support →
          </a>
        </div>
      </div>
    </section>
  );
}
