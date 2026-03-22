import { useState, useEffect } from 'react';
import { C } from '../constants/colors.js';
import { RATES } from '../constants/data.js';

// ADR-006: Calculator placed in hero — answers the primary user anxiety:
// "How much will my family actually receive?" Competitor comparison converts skeptics.
export default function Calculator({ onCTA }) {
  const [amount, setAmount]     = useState(250);
  const [currency, setCurrency] = useState('USD');
  const [rate, setRate]         = useState(RATES.USD);
  const [flash, setFlash]       = useState(false);

  useEffect(() => {
    setRate(RATES[currency]);
  }, [currency]);

  // Simulate live rate fluctuation
  useEffect(() => {
    const t = setInterval(() => {
      setRate(r => {
        const next = +(r + (Math.random() - 0.5) * 0.28).toFixed(2);
        setFlash(true);
        setTimeout(() => setFlash(false), 600);
        return next;
      });
    }, 3800);
    return () => clearInterval(t);
  }, []);

  const kes          = Math.floor(amount * rate);
  const bankKes      = Math.floor(amount * rate * 0.961);
  const westernUnion = Math.floor(amount * rate * 0.954);
  const saved        = kes - bankKes;

  return (
    <div className="card" style={{ padding: 28, boxShadow: '0 28px 64px rgba(13,59,46,0.14)', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative circle */}
      <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(212,168,67,0.06)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <h3 className="cormorant" style={{ fontSize: 20, fontWeight: 700, color: C.forest }}>Live rate calculator</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: C.success, background: 'rgba(45,106,79,0.09)', padding: '5px 11px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 1, fontFamily: "'Syne', sans-serif" }}>
          <span className="live-dot" /> Live
        </div>
      </div>

      {/* Currency + Amount row */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <select
          value={currency}
          onChange={e => setCurrency(e.target.value)}
          className="field"
          style={{ width: 100, flex: 'none' }}
        >
          {Object.keys(RATES).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          type="number"
          min={1}
          value={amount}
          onChange={e => setAmount(Math.max(1, Number(e.target.value)))}
          className="field"
          style={{ flex: 1 }}
        />
      </div>

      {/* Rate display */}
      <div style={{ background: C.creamDark, borderRadius: 11, padding: '13px 16px', marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: C.muted, fontFamily: "'Syne', sans-serif", fontWeight: 500 }}>1 {currency} =</span>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 22, color: flash ? C.gold : C.forest, transition: 'color 0.4s' }}>
          KES {rate.toFixed(2)}
        </span>
      </div>

      {/* Comparison table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {/* Sendika — winner row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'rgba(13,59,46,0.06)', border: `1.5px solid rgba(13,59,46,0.18)`,
          borderRadius: 11, padding: '12px 16px',
        }}>
          <div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: C.forest }}>Sendika</span>
            <span style={{ fontSize: 11, color: C.success, background: 'rgba(45,106,79,0.1)', padding: '2px 7px', borderRadius: 20, marginLeft: 8, fontWeight: 600, fontFamily: "'Syne', sans-serif" }}>Best</span>
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 20, color: C.forest }}>
            KES {kes.toLocaleString()}
          </span>
        </div>

        {/* Bank row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderRadius: 9, border: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 13, color: C.muted, fontFamily: "'Outfit', sans-serif" }}>Bank Wire</span>
          <span style={{ fontSize: 16, color: C.muted, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, textDecoration: 'line-through' }}>
            KES {bankKes.toLocaleString()}
          </span>
        </div>

        {/* Western Union row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderRadius: 9, border: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 13, color: C.muted, fontFamily: "'Outfit', sans-serif" }}>Western Union</span>
          <span style={{ fontSize: 16, color: C.muted, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, textDecoration: 'line-through' }}>
            KES {westernUnion.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Savings callout */}
      <div style={{ background: 'rgba(212,168,67,0.1)', border: `1px solid rgba(212,168,67,0.3)`, borderRadius: 10, padding: '11px 16px', marginBottom: 18, fontSize: 13 }}>
        💰 Your family receives{' '}
        <strong style={{ color: C.forest }}>KES {saved.toLocaleString()} more</strong> than a bank transfer — every single time.
      </div>

      <button className="btn-primary" onClick={onCTA}
        style={{ width: '100%', padding: '14px 0', borderRadius: 12, fontSize: 15 }}>
        Get your Sendika @tag →
      </button>
      <p style={{ textAlign: 'center', fontSize: 11, color: C.sand, marginTop: 10, fontFamily: "'Outfit', sans-serif" }}>
        0.8% flat fee · Live mid-market rate · No hidden charges
      </p>
    </div>
  );
}
