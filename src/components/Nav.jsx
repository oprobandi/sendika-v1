import { C } from '../constants/colors.js';

export default function Nav({ onSignup }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(250,246,238,0.90)', backdropFilter: 'blur(18px)',
      borderBottom: `1px solid ${C.border}`,
      padding: '0 6vw', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', height: 68,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(13,59,46,0.3)',
        }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 800, fontSize: 18, color: C.gold }}>S</span>
        </div>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 800, fontSize: 22, color: C.forest, letterSpacing: '-0.02em' }}>
          Sendi<span style={{ color: C.gold }}>ka</span>
        </span>
      </div>

      {/* Links */}
      <div className="nav-links" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        {['How it works', 'Rates', 'Wallets', 'Security'].map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(/ /g,'-')}`} style={{
            fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 500,
            color: C.muted, letterSpacing: '0.04em',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.target.style.color = C.forest}
          onMouseLeave={e => e.target.style.color = C.muted}
          >{l}</a>
        ))}
      </div>

      {/* CTAs */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button className="btn-outline" onClick={() => onSignup('')}
          style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13 }}>
          Sign in
        </button>
        <button className="btn-primary" onClick={() => onSignup('')}
          style={{ padding: '10px 20px', borderRadius: 10, fontSize: 13 }}>
          Claim @tag →
        </button>
      </div>
    </nav>
  );
}
