import { useState, useEffect } from 'react';
import { C } from '../constants/colors.js';
import { RATES, TYPE_WORDS } from '../constants/data.js';
import Calculator from './Calculator.jsx';

export default function Hero({ onSignup }) {
  const [tryTag, setTryTag]         = useState('');
  const [tagAvailable, setTagAvail] = useState(false);
  const [typingWord, setTypingWord] = useState(TYPE_WORDS[0]);
  const [charIdx, setCharIdx]       = useState(TYPE_WORDS[0].length);
  const [wordIdx, setWordIdx]       = useState(0);
  const [deleting, setDeleting]     = useState(false);
  const [rate, setRate]             = useState(RATES.USD);

  // Live rate in badge
  useEffect(() => {
    const t = setInterval(() => setRate(r => +(r + (Math.random() - 0.5) * 0.22).toFixed(2)), 3800);
    return () => clearInterval(t);
  }, []);

  // Typewriter
  useEffect(() => {
    const word  = TYPE_WORDS[wordIdx];
    const delay = deleting ? 52 : charIdx === word.length ? 2000 : 95;
    const t = setTimeout(() => {
      if (!deleting) {
        if (charIdx < word.length) { setTypingWord(word.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
        else setDeleting(true);
      } else {
        if (charIdx > 0) { setTypingWord(word.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
        else { setDeleting(false); setWordIdx(i => (i + 1) % TYPE_WORDS.length); }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx]);

  const handleClaim = () => { if (tryTag.length >= 2) setTagAvail(true); };

  return (
    <section style={{ paddingTop: 68, maxWidth: 1180, margin: '0 auto', padding: '110px 6vw 80px' }}>
      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>

        {/* ── LEFT ── */}
        <div>
          {/* Live rate badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '7px 14px', background: C.white,
            border: `1px solid ${C.border}`, borderRadius: 40,
            marginBottom: 28, fontSize: 13, color: C.muted,
            boxShadow: '0 2px 10px rgba(13,59,46,0.07)', fontFamily: "'Outfit', sans-serif",
          }}>
            <span className="live-dot" />
            Live: 1 USD = <strong style={{ color: C.forest }}>KES {rate.toFixed(2)}</strong>
            <span style={{ width: 1, height: 13, background: C.border, display: 'inline-block' }} />
            🇺🇸 🇬🇧 🇦🇪 🇨🇦 ₿
          </div>

          {/* Headline */}
          <h1 className="cormorant" style={{
            fontSize: 'clamp(36px, 5.5vw, 64px)',
            fontWeight: 800, lineHeight: 1.08,
            letterSpacing: '-1.5px', marginBottom: 22, color: C.charcoal,
          }}>
            Money from{' '}
            <em style={{ color: C.gold, borderBottom: `3px solid ${C.gold}`, paddingBottom: 2 }}>
              <span className="cursor">{typingWord}</span>
            </em>
            <br />straight to your<br />
            <span style={{ color: C.forest }}>M-Pesa</span> in seconds.
          </h1>

          <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.8, marginBottom: 34, maxWidth: 440, fontFamily: "'Outfit', sans-serif" }}>
            Claim your <strong style={{ color: C.charcoal }}>@sendika tag</strong>. Share one link.
            Anyone in the world — or any crypto wallet — sends money and you wake up to it in M-Pesa, Airtel Money, or your bank.
          </p>

          {/* Tag claim input */}
          <div style={{ maxWidth: 490, marginBottom: 10 }}>
            <div className="tag-wrap">
              <span className="tag-pre">sendika.io/@</span>
              <input
                className="tag-in"
                value={tryTag}
                onChange={e => { setTryTag(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, '')); setTagAvail(false); }}
                onKeyDown={e => e.key === 'Enter' && handleClaim()}
                placeholder="yourname"
              />
              <button className="btn-primary" onClick={handleClaim}
                style={{ padding: '0 20px', margin: 6, borderRadius: 9, fontSize: 14 }}>
                Claim →
              </button>
            </div>

            {/* Available badge */}
            {tagAvailable && tryTag && (
              <div className="anim-up" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '13px 16px', marginTop: 10,
                background: 'rgba(45,106,79,0.07)', border: '1px solid rgba(45,106,79,0.28)',
                borderRadius: 11, flexWrap: 'wrap', gap: 10,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: C.success, fontSize: 16 }}>✓</span>
                  <span style={{ color: C.forest, fontWeight: 700, fontSize: 14, fontFamily: "'Syne', sans-serif" }}>
                    @{tryTag} is available — grab it free!
                  </span>
                </div>
                <button className="btn-primary" onClick={() => onSignup(tryTag)}
                  style={{ padding: '8px 16px', borderRadius: 8, fontSize: 13 }}>
                  Sign up free →
                </button>
              </div>
            )}
          </div>

          <p style={{ fontSize: 12, color: C.sand, marginBottom: 30, fontFamily: "'Outfit', sans-serif" }}>
            No card needed · Free forever · 60-second setup
          </p>

          {/* Social proof avatars */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ display: 'flex' }}>
              {['NW','CO','SK','AK','DO'].map((init, i) => (
                <div key={init} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: [C.forest, C.forestMid, C.forestLight, '#3D8B65', '#52A87A'][i],
                  border: `2.5px solid ${C.cream}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginLeft: i > 0 ? -10 : 0,
                  fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 12, color: C.gold,
                }}>{init}</div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: C.charcoal, fontFamily: "'Syne', sans-serif" }}>50,000+ Kenyans</p>
              <p style={{ fontSize: 12, color: C.muted, fontFamily: "'Outfit', sans-serif" }}>receive from abroad & crypto daily</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Calculator ── */}
        <Calculator onCTA={() => onSignup('')} />
      </div>
    </section>
  );
}
