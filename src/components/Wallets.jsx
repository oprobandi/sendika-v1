import { C } from '../constants/colors.js';
import { WALLETS, CRYPTO_SOURCES, FIAT_SOURCES } from '../constants/data.js';

const WALLET_ICONS = { 'M-Pesa': '📱', 'Airtel Money': '📶', 'Equity Bank': '🏦', 'KCB': '🏦', 'T-Kash': '📲' };
const CRYPTO_ICONS = { USDT: '💵', USDC: '💵', BTC: '₿', ETH: 'Ξ' };

export default function Wallets() {
  return (
    <section id="wallets" style={{ padding: '100px 6vw', background: C.creamDark }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

          {/* Left */}
          <div>
            <p className="eyebrow" style={{ marginBottom: 12 }}>Supported Wallets</p>
            <h2 className="cormorant" style={{ fontSize: 'clamp(24px,3.5vw,42px)', fontWeight: 800, color: C.forest, marginBottom: 14, lineHeight: 1.12 }}>
              Every major payment method.<br />
              <em style={{ color: C.gold }}>One destination.</em>
            </h2>
            <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.75, marginBottom: 32, fontFamily: "'Outfit', sans-serif" }}>
              Senders pay in fiat or crypto. You receive in the wallet you already use — no new accounts, no extra apps.
            </p>

            {/* Receive wallets */}
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.sand, marginBottom: 12 }}>You receive in</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
              {WALLETS.map(w => (
                <div key={w} style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '9px 16px', borderRadius: 40,
                  background: 'rgba(13,59,46,0.07)', border: `1.5px solid rgba(13,59,46,0.18)`,
                  fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 600, color: C.forest,
                }}>
                  <span>{WALLET_ICONS[w]}</span>{w}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
              <div style={{ flex: 1, height: 1, background: C.border }} />
              <span style={{ fontSize: 18 }}>⚡</span>
              <div style={{ flex: 1, height: 1, background: C.border }} />
            </div>

            {/* Send from — crypto */}
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.sand, marginBottom: 12 }}>They send from (crypto)</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {CRYPTO_SOURCES.map(s => (
                <div key={s} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 14px', background: C.white,
                  border: `1px solid ${C.border}`, borderRadius: 8,
                  fontSize: 13, color: C.muted, fontWeight: 500, fontFamily: "'Outfit', sans-serif",
                }}>
                  <span>{CRYPTO_ICONS[s]}</span>{s}
                </div>
              ))}
            </div>

            {/* Send from — fiat */}
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.sand, marginBottom: 12 }}>They send from (fiat)</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {FIAT_SOURCES.map(s => (
                <div key={s} style={{
                  padding: '8px 14px', background: C.white,
                  border: `1px solid ${C.border}`, borderRadius: 8,
                  fontSize: 13, color: C.muted, fontWeight: 500, fontFamily: "'Outfit', sans-serif",
                }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Right — visual flow diagram */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { from: '🇺🇸 James, USA', via: 'USD → KES', to: 'M-Pesa', amount: 'KES 12,400', time: '< 60s' },
              { from: '₿ Mwenda, Bitcoin', via: 'USDT → KES', to: 'Equity Bank', amount: 'KES 45,800', time: '< 2min' },
              { from: '🇬🇧 Sarah, UK', via: 'GBP → KES', to: 'Airtel Money', amount: 'KES 8,750', time: '< 60s' },
            ].map((flow, i) => (
              <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontSize: 13, color: C.muted, flex: 1, fontFamily: "'Outfit', sans-serif", minWidth: 0 }}>
                  <p style={{ fontWeight: 600, color: C.charcoal, fontSize: 14, marginBottom: 2 }}>{flow.from}</p>
                  <p style={{ fontSize: 12, color: C.sand }}>{flow.via}</p>
                </div>
                <div style={{ fontSize: 20, color: C.gold }}>→</div>
                <div style={{ textAlign: 'right', minWidth: 0 }}>
                  <p style={{ fontWeight: 700, color: C.forest, fontSize: 15, fontFamily: "'Cormorant Garamond', serif" }}>{flow.amount}</p>
                  <p style={{ fontSize: 12, color: C.success, fontFamily: "'Syne', sans-serif", fontWeight: 600 }}>{flow.to} · {flow.time}</p>
                </div>
              </div>
            ))}
            <div style={{
              background: C.forest, borderRadius: 14, padding: '14px 20px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span className="live-dot" style={{ background: C.gold }} />
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: "'Outfit', sans-serif" }}>
                Real transactions — updated live
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
