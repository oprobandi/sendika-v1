import { C } from '../constants/colors.js';
import { TESTIMONIALS } from '../constants/data.js';

// ADR-005: No stock photos — Kenyans who recognise an Unsplash face immediately
// lose trust. Initials + colour avatars are honest and culturally neutral.
export default function Testimonials() {
  return (
    <section style={{ background: C.white, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: '100px 6vw' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <p className="eyebrow" style={{ marginBottom: 12 }}>Real Kenyans, real stories</p>
          <h2 className="cormorant" style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.1 }}>
            <em style={{ color: C.gold }}>Thousands</em> waking up<br />to money every day
          </h2>
        </div>

        <div className="three-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card card-hover" style={{ padding: 26, background: C.cream }}>
              <div className="cormorant" style={{ fontSize: 56, color: C.creamMid, lineHeight: 1, marginBottom: 8 }}>"</div>
              <p style={{ fontSize: 15, color: '#3A2E26', lineHeight: 1.8, marginBottom: 24, fontFamily: "'Outfit', sans-serif", fontStyle: 'italic' }}>
                {t.q}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Authentic colour avatar — no stock photos */}
                <div style={{
                  width: 46, height: 46, borderRadius: '50%',
                  background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Cormorant Garamond', serif", fontWeight: 800, fontSize: 16, color: C.gold,
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Syne', sans-serif", color: C.charcoal }}>{t.name}</p>
                  <p style={{ fontSize: 12, color: C.muted, fontFamily: "'Outfit', sans-serif" }}>📍 {t.loc}, Kenya</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p style={{ textAlign: 'center', fontSize: 12, color: C.sand, marginTop: 28, fontFamily: "'Outfit', sans-serif" }}>
          Names used with permission. We never use stock photos or fabricated reviews.
        </p>
      </div>
    </section>
  );
}
