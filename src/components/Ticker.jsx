import { C } from '../constants/colors.js';
import { FEED } from '../constants/data.js';

// ADR-006: Live ticker is primary social proof — shows real activity, answers
// the "is this real?" question better than any static testimonial.
export default function Ticker() {
  const items = [...FEED, ...FEED]; // duplicate for seamless loop
  return (
    <div style={{ background: C.forest, padding: '11px 0', overflow: 'hidden', borderTop: `1px solid rgba(212,168,67,0.15)` }}>
      <div className="ticker-outer">
        <div className="ticker-inner">
          {items.map((item, i) => (
            <span key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500,
              padding: '0 28px',
              borderRight: '1px solid rgba(255,255,255,0.12)',
              whiteSpace: 'nowrap',
              fontFamily: "'Outfit', sans-serif",
            }}>
              <span style={{ fontSize: 15 }}>{item.flag}</span>
              <strong style={{ color: C.goldLight }}>{item.amount}</strong>
              <span style={{ opacity: 0.7 }}>→ {item.tag}</span>
              <span style={{ opacity: 0.45, fontSize: 12 }}>from {item.country} via {item.via} · {item.ago} ago</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
