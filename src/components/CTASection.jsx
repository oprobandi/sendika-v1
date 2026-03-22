import { C } from '../constants/colors.js';

export default function CTASection({ onSignup }) {
  return (
    <section style={{ padding: '80px 6vw' }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto',
        background: `linear-gradient(135deg, ${C.forest} 0%, ${C.forestMid} 100%)`,
        borderRadius: 28, padding: '80px 8vw', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-30%', left: '-10%', width: '50%', height: '160%', background: 'radial-gradient(ellipse, rgba(212,168,67,0.1) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 16px', background: 'rgba(212,168,67,0.12)', border: '1px solid rgba(212,168,67,0.25)', borderRadius: 40, fontSize: 13, color: C.goldLight, fontWeight: 600, marginBottom: 24, fontFamily: "'Syne', sans-serif" }}>
            🇰🇪 Made for Kenya
          </div>
          <h2 className="cormorant" style={{ fontSize: 'clamp(30px,5vw,60px)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, color: C.white, marginBottom: 18, maxWidth: 600, margin: '0 auto 18px' }}>
            Your @tag is waiting.<br /><em style={{ color: C.gold }}>Claim it free.</em>
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.55)', marginBottom: 38, lineHeight: 1.75, fontFamily: "'Outfit', sans-serif" }}>
            Join 50,000+ Kenyans already using Sendika to receive money from abroad and crypto wallets — instantly, at the best rates, straight to M-Pesa.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-gold" onClick={() => onSignup('')}
              style={{ padding: '16px 40px', borderRadius: 13, fontWeight: 800, fontSize: 17 }}>
              Get sendika.io/@you →
            </button>
            <button className="btn-outline-white" onClick={() => onSignup('')}
              style={{ padding: '16px 24px', borderRadius: 13, fontSize: 15 }}>
              Watch how it works
            </button>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 18, fontFamily: "'Outfit', sans-serif" }}>
            Free forever · No card needed · Takes 60 seconds
          </p>
        </div>
      </div>
    </section>
  );
}
