import { C } from '../constants/colors.js';

export default function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${C.border}`, background: C.white,
      padding: '32px 6vw',
    }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 800, fontSize: 16, color: C.gold }}>S</span>
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 800, fontSize: 18, color: C.forest }}>
            Sendi<span style={{ color: C.gold }}>ka</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {['Privacy', 'Terms', 'Support', 'Security', 'Developers', 'Blog'].map(l => (
            <a key={l} href="#" style={{
              fontSize: 13, color: C.muted, fontFamily: "'Syne', sans-serif", fontWeight: 500,
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => e.target.style.color = C.forest}
            onMouseLeave={e => e.target.style.color = C.muted}
            >{l}</a>
          ))}
        </div>

        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 12, color: C.sand, fontFamily: "'Outfit', sans-serif" }}>© 2025 Sendika Ltd.</p>
          <p style={{ fontSize: 11, color: C.sand, fontFamily: "'Outfit', sans-serif" }}>
            Licensed by CBK · CBK/PSP/2025/0142 · Built with ❤️ for Kenya 🇰🇪
          </p>
        </div>
      </div>
    </footer>
  );
}
