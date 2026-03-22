import { C } from '../constants/colors.js';

const STEPS = [
  {
    n: '01', icon: '🔗',
    title: 'Claim your @tag',
    desc: 'Pick sendika.io/@you — your permanent payment identity. Free in 60 seconds. Works for both fiat & crypto senders.',
  },
  {
    n: '02', icon: '💸',
    title: 'Share it anywhere',
    desc: 'Drop it in your WhatsApp, Instagram bio, or send it to family abroad. They pay in any currency — we handle the rest.',
  },
  {
    n: '03', icon: '📲',
    title: 'Wake up to M-Pesa',
    desc: 'Every payment auto-converts at the live mid-market rate and lands in your chosen wallet in under 60 seconds. Always.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: '100px 6vw', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <p className="eyebrow" style={{ marginBottom: 12 }}>Simple by design</p>
        <h2 className="cormorant" style={{
          fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 800,
          letterSpacing: '-1px', color: C.charcoal, lineHeight: 1.12,
        }}>
          Three steps to receiving<br />
          <em style={{ color: C.gold }}>money from anywhere</em>
        </h2>
      </div>

      <div className="three-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
        {STEPS.map(s => (
          <div key={s.n} className="card card-hover" style={{ overflow: 'hidden' }}>
            {/* Coloured top bar */}
            <div style={{ height: 5, background: `linear-gradient(90deg, ${C.forest}, ${C.gold})` }} />
            <div style={{ padding: 26 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 13,
                  background: 'rgba(13,59,46,0.07)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 1.3 * 16,
                }}>{s.icon}</div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 800, color: C.sand, letterSpacing: 3 }}>{s.n}</span>
              </div>
              <h3 className="cormorant" style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, color: C.forest }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.75, fontFamily: "'Outfit', sans-serif" }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
