import { C } from '../constants/colors.js';

const FEATURES = [
  {
    icon: '🪙', title: 'Crypto → Mobile Money',
    desc: 'The only platform converting BTC, ETH, USDT directly to M-Pesa or Airtel Money with no manual P2P steps. Fully automated, under 2 minutes.',
    tag: 'Unique in Kenya', accent: false,
  },
  {
    icon: '🎯', title: 'Recipient-First Design',
    desc: 'The receiver controls everything — which wallet, which currency. The sender just needs your @tag. No account details shared with anyone.',
    tag: 'Built for Kenya', accent: true,
  },
  {
    icon: '💡', title: 'Live Mid-Market FX',
    desc: 'We use the real interbank rate and charge one flat 0.8% fee. No weekend markups, no hidden spreads. What you see is what lands in your wallet.',
    tag: 'Transparent', accent: false,
  },
  {
    icon: '🔐', title: 'CBK Licensed & Insured',
    desc: 'Sandbox licensed under Kenya\'s National Payments Strategy. Customer funds ring-fenced at Equity Bank under KDIC insurance. Not a grey-zone operator.',
    tag: 'Regulated', accent: true,
  },
];

export default function Features() {
  return (
    <section id="features" style={{ padding: '0 6vw 100px', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{ marginBottom: 52 }}>
        <p className="eyebrow" style={{ marginBottom: 12 }}>Why Sendika</p>
        <h2 className="cormorant" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 800, color: C.forest, lineHeight: 1.15 }}>
          Built for Kenya.<br />Ready for the world.
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
        {FEATURES.map(f => (
          <div key={f.title} className="card-hover" style={{
            background: f.accent ? C.creamDark : C.white,
            border: `1px solid ${f.accent ? C.creamMid : C.border}`,
            borderRadius: 20, padding: '2rem',
            transition: 'all 0.3s',
          }}>
            <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: C.forest, marginBottom: 8 }}>{f.title}</h3>
            <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.75, marginBottom: 14, fontFamily: "'Outfit', sans-serif" }}>{f.desc}</p>
            <span style={{
              display: 'inline-block',
              background: 'rgba(13,59,46,0.07)', padding: '4px 12px',
              borderRadius: 100, fontSize: 11, fontWeight: 700,
              color: C.forestMid, fontFamily: "'Syne', sans-serif",
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>{f.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
