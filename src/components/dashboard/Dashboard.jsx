import { useState } from 'react';
import { C } from '../../constants/colors.js';
import { RATES } from '../../constants/data.js';

// ADR-004: Dashboard must close the loop — users need to see the product
// working after signup, not be returned to the landing page.

const MOCK_TRANSACTIONS = [
  { from: '🇺🇸 James K., USA',     via: 'Wise',         amount: '+KES 12,400', time: '2 min ago',  settled: true  },
  { from: '₿ Mwenda, BTC Wallet',  via: 'USDT',         amount: '+KES 45,800', time: '38 min ago', settled: true  },
  { from: '🇬🇧 Sarah M., UK',      via: 'Bank Transfer', amount: '+KES 8,750',  time: '1 hr ago',   settled: true  },
  { from: 'Payout',                 via: 'M-Pesa',       amount: '−KES 15,000', time: 'Yesterday',  settled: false },
  { from: '🇦🇪 Ahmed R., UAE',     via: 'PayPal',       amount: '+KES 31,200', time: '2 days ago', settled: true  },
];

export default function Dashboard({ user, onBack }) {
  const { tag, wallet, walletNum } = user;
  const rate = RATES.USD;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(`https://sendika.io/@${tag}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>

      {/* Dashboard nav */}
      <nav style={{
        background: C.white, borderBottom: `1px solid ${C.border}`,
        padding: '0 6vw', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 64,
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 800, fontSize: 16, color: C.gold }}>S</span>
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 800, fontSize: 19, color: C.forest }}>
            Sendi<span style={{ color: C.gold }}>ka</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="live-dot" />
          <span style={{ fontSize: 13, color: C.muted, fontFamily: "'Syne',sans-serif", fontWeight: 500 }}>@{tag}</span>
          <button className="btn-outline" onClick={onBack}
            style={{ padding: '7px 16px', borderRadius: 8, fontSize: 13 }}>
            ← Home
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 6vw 100px' }}>

        {/* Welcome */}
        <div style={{ marginBottom: 30 }}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>Welcome back</p>
          <h1 className="cormorant" style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: 800, letterSpacing: '-0.5px', color: C.charcoal }}>
            Morning, <span style={{ color: C.forest }}>@{tag}</span> 👋
          </h1>
        </div>

        {/* Balance + Link row */}
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>

          {/* Balance card */}
          <div className="card" style={{ padding: 26, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(212,168,67,0.06)', pointerEvents: 'none' }} />
            <p className="eyebrow" style={{ marginBottom: 8 }}>Balance (KES)</p>
            <div className="cormorant" style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-1px', marginBottom: 4, color: C.charcoal }}>
              48,<span style={{ color: C.forest }}>750</span>
            </div>
            <p style={{ fontSize: 12, color: C.muted, fontFamily: "'Outfit',sans-serif" }}>
              ≈ USD {(48750 / rate).toFixed(2)} at today's rate
            </p>
          </div>

          {/* Payment link card */}
          <div className="card grain" style={{ padding: 26, background: C.forest, border: 'none', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
            <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: 8 }}>Your payment link</p>
            <p style={{ color: C.white, fontWeight: 700, fontSize: 15, marginBottom: 18, fontFamily: "'Syne',sans-serif" }}>
              sendika.io/@{tag}
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={handleCopy} style={{
                flex: 1, padding: '9px 0',
                background: copied ? 'rgba(212,168,67,0.25)' : 'rgba(255,255,255,0.12)',
                border: `1px solid ${copied ? C.gold : 'rgba(255,255,255,0.2)'}`,
                borderRadius: 8, color: copied ? C.gold : 'rgba(255,255,255,0.8)',
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
                fontFamily: "'Syne',sans-serif", transition: 'all 0.2s',
              }}>
                {copied ? '✓ Copied!' : '📋 Copy'}
              </button>
              <button onClick={() => alert('Share sheet — demo only')} style={{
                flex: 1, padding: '9px 0', background: C.white,
                border: `1px solid ${C.white}`, borderRadius: 8,
                color: C.forest, fontWeight: 700, fontSize: 13,
                cursor: 'pointer', fontFamily: "'Syne',sans-serif",
              }}>↗ Share</button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 22 }}>
          {[
            ['Today',       'KES 12,400', '+3 transfers',  C.success],
            ['This month',  'KES 48,750', '+18 transfers', C.success],
            ['Auto-payout', wallet,       'Active ✓',      C.gold   ],
          ].map(([k, v, sub, col]) => (
            <div key={k} className="card" style={{ padding: '16px 20px' }}>
              <p className="eyebrow" style={{ marginBottom: 6, color: C.sand }}>{k}</p>
              <p style={{ fontWeight: 800, fontSize: 17, marginBottom: 3, fontFamily: "'Cormorant Garamond',serif", color: C.charcoal }}>{v}</p>
              <p style={{ fontSize: 12, color: col, fontWeight: 600, fontFamily: "'Syne',sans-serif" }}>{sub}</p>
            </div>
          ))}
        </div>

        {/* Auto-payout rule */}
        <div className="card" style={{
          padding: '18px 22px', marginBottom: 28,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 14, flexWrap: 'wrap', borderLeft: `4px solid ${C.gold}`,
        }}>
          <div>
            <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: C.gold, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
              Auto-Payout Rule Active
            </p>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, fontFamily: "'Syne',sans-serif", color: C.charcoal }}>
              All incoming → {wallet} ({walletNum || '07XX XXX XXX'})
            </p>
            <p style={{ fontSize: 13, color: C.muted, fontFamily: "'Outfit',sans-serif" }}>
              Converts at live mid-market rate · Lands in under 60s · 0.8% fee only
            </p>
          </div>
          <button style={{
            padding: '9px 18px', background: C.creamDark, border: `1.5px solid ${C.border}`,
            borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", color: C.muted, whiteSpace: 'nowrap', transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = C.gold}
          onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
          >Modify Rule</button>
        </div>

        {/* Transactions */}
        <h3 className="cormorant" style={{ fontSize: 24, fontWeight: 700, marginBottom: 14, color: C.charcoal }}>
          Recent Movements
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {MOCK_TRANSACTIONS.map((tx, i) => {
            const isIn = tx.amount.startsWith('+');
            return (
              <div key={i} className="card card-hover" style={{ padding: '15px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 12, fontSize: 18,
                    background: isIn ? 'rgba(45,106,79,0.09)' : 'rgba(212,168,67,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: isIn ? C.success : C.gold, fontWeight: 700,
                  }}>
                    {isIn ? '↓' : '↑'}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14, fontFamily: "'Syne',sans-serif", color: C.charcoal }}>{tx.from}</p>
                    <p style={{ fontSize: 12, color: C.muted, fontFamily: "'Outfit',sans-serif" }}>via {tx.via} · {tx.time}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700, fontSize: 16, fontFamily: "'Cormorant Garamond',serif", color: isIn ? C.success : C.charcoal }}>
                    {tx.amount}
                  </p>
                  <p style={{ fontSize: 11, color: C.sand, fontFamily: "'Outfit',sans-serif" }}>
                    {tx.settled ? 'Settled' : 'Completed'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dispute notice */}
        <div style={{ marginTop: 28, padding: '14px 18px', background: 'rgba(13,59,46,0.04)', border: `1px solid rgba(13,59,46,0.1)`, borderRadius: 11, fontSize: 13, color: C.muted, fontFamily: "'Outfit',sans-serif", lineHeight: 1.65 }}>
          ⚖️ <strong>Issue with a transaction?</strong> WhatsApp <strong>+254 700 000 000</strong> or call toll-free <strong>0800 723 454</strong>. All disputes reviewed within 2 hours.
        </div>
      </div>
    </div>
  );
}
