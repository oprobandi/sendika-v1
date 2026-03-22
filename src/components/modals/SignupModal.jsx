import { useState } from 'react';
import { C } from '../../constants/colors.js';
import { WALLETS } from '../../constants/data.js';

// ADR-003: OTP-first signup — phone number before anything else.
// This mirrors how every trusted Kenyan service authenticates (M-Pesa, banks, NHIF).
// Email/password-first is a Western SaaS pattern that erodes trust in this context.

const STEPS = [
  { n: 1, label: 'Phone' },
  { n: 2, label: '@Tag'  },
  { n: 3, label: 'Wallet'},
];

export default function SignupModal({ prefillTag = '', onClose, onDone }) {
  const [step,      setStep]     = useState(1);
  const [phone,     setPhone]    = useState('');
  const [otp,       setOtp]      = useState('');
  const [otpSent,   setOtpSent]  = useState(false);
  const [tag,       setTag]      = useState(prefillTag);
  const [wallet,    setWallet]   = useState('M-Pesa');
  const [walletNum, setWalletNum]= useState('');

  const next = () => setStep(s => s + 1);

  const finish = () => {
    if (walletNum.length >= 6) onDone({ tag, wallet, walletNum, phone });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(13,59,46,0.55)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem', animation: 'fadeIn 0.25s ease',
    }}
    onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-in" style={{
        background: C.cream, borderRadius: 26, width: '100%', maxWidth: 480,
        padding: '2.2rem', position: 'relative',
        boxShadow: '0 48px 96px rgba(13,59,46,0.28)',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16,
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(13,59,46,0.07)', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, color: C.muted, transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(13,59,46,0.14)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(13,59,46,0.07)'}
        >✕</button>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 800, fontSize: 16, color: C.gold }}>S</span>
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 800, fontSize: 18, color: C.forest }}>
            Sendi<span style={{ color: C.gold }}>ka</span>
          </span>
        </div>

        {/* Step progress */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
          {STEPS.map((s, i) => {
            const done   = step > s.n;
            const active = step === s.n;
            return (
              <div key={s.n} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, fontFamily: "'Syne',sans-serif",
                    background: done ? C.forestMid : active ? C.forest : 'rgba(13,59,46,0.1)',
                    color: done || active ? C.gold : C.sand,
                    transition: 'all 0.3s',
                  }}>
                    {done ? '✓' : s.n}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: active ? 700 : 400, color: active ? C.forest : C.sand, fontFamily: "'Syne',sans-serif", whiteSpace: 'nowrap' }}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{ flex: 1, height: 1.5, background: done ? C.forestMid : C.border, margin: '0 10px', borderRadius: 1 }} />
                )}
              </div>
            );
          })}
        </div>

        {/* ── STEP 1: Phone + OTP ── */}
        {step === 1 && (
          <div className="anim-up">
            <h2 className="cormorant" style={{ fontSize: 26, fontWeight: 800, color: C.forest, marginBottom: 6 }}>
              Verify your phone
            </h2>
            <p style={{ fontSize: 14, color: C.muted, marginBottom: 22, fontFamily: "'Outfit',sans-serif", lineHeight: 1.65 }}>
              We use your Kenyan number as your identity — the same way M-Pesa does.
            </p>

            <label style={{ display: 'block', fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
              Kenyan phone number
            </label>
            <div style={{ display: 'flex', background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 11, overflow: 'hidden', marginBottom: 16, transition: 'border-color 0.2s' }}
              onFocusCapture={e => e.currentTarget.style.borderColor = C.gold}
              onBlurCapture={e => e.currentTarget.style.borderColor = C.border}
            >
              <span style={{ padding: '13px 14px', color: C.muted, fontSize: 14, borderRight: `1px solid ${C.border}`, whiteSpace: 'nowrap', fontFamily: "'Outfit',sans-serif" }}>
                🇰🇪 +254
              </span>
              <input
                className="field"
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g,'').slice(0,9))}
                placeholder="7XX XXX XXX"
                style={{ border: 'none', background: 'transparent', borderRadius: 0, flex: 1 }}
              />
            </div>

            {!otpSent ? (
              <button className="btn-primary"
                onClick={() => phone.length >= 9 && setOtpSent(true)}
                disabled={phone.length < 9}
                style={{ width: '100%', padding: 14, borderRadius: 12, fontSize: 15 }}>
                Send verification SMS →
              </button>
            ) : (
              <>
                <div style={{ padding: '11px 14px', marginBottom: 16, background: 'rgba(45,106,79,0.06)', border: '1px solid rgba(45,106,79,0.25)', borderRadius: 10, fontSize: 13, color: C.success, fontWeight: 600, fontFamily: "'Syne',sans-serif" }}>
                  ✓ Code sent to +254 {phone}
                </div>
                <label style={{ display: 'block', fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                  6-digit code
                </label>
                <input
                  className="field"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))}
                  placeholder="000000"
                  style={{ letterSpacing: 12, fontSize: 26, textAlign: 'center', fontWeight: 800, marginBottom: 16, fontFamily: "'Cormorant Garamond',serif" }}
                />
                <button className="btn-primary"
                  onClick={() => otp.length === 6 && next()}
                  disabled={otp.length < 6}
                  style={{ width: '100%', padding: 14, borderRadius: 12, fontSize: 15 }}>
                  Verify & continue →
                </button>
              </>
            )}
            <p style={{ textAlign: 'center', fontSize: 12, color: C.sand, marginTop: 14, fontFamily: "'Outfit',sans-serif" }}>
              By continuing you agree to our <a href="#" style={{ color: C.forestMid, textDecoration: 'underline' }}>Terms</a> &amp; <a href="#" style={{ color: C.forestMid, textDecoration: 'underline' }}>Privacy Policy</a>
            </p>
          </div>
        )}

        {/* ── STEP 2: Claim @tag ── */}
        {step === 2 && (
          <div className="anim-up">
            <h2 className="cormorant" style={{ fontSize: 26, fontWeight: 800, color: C.forest, marginBottom: 6 }}>
              Claim your @tag
            </h2>
            <p style={{ fontSize: 14, color: C.muted, marginBottom: 22, fontFamily: "'Outfit',sans-serif", lineHeight: 1.65 }}>
              This is your permanent payment identity. People worldwide will send money to this — pick something memorable.
            </p>

            <label style={{ display: 'block', fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
              Your @tag
            </label>
            <div className="tag-wrap" style={{ marginBottom: tag.length >= 2 ? 10 : 18 }}>
              <span className="tag-pre" style={{ fontSize: 14 }}>sendika.io/@</span>
              <input
                className="tag-in"
                style={{ fontSize: 15 }}
                value={tag}
                onChange={e => setTag(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g,''))}
                placeholder="yourname"
              />
            </div>

            {tag.length >= 2 && (
              <div style={{ padding: '10px 14px', marginBottom: 16, background: 'rgba(45,106,79,0.06)', border: '1px solid rgba(45,106,79,0.25)', borderRadius: 9, fontSize: 13, color: C.success, fontWeight: 600, fontFamily: "'Syne',sans-serif" }}>
                ✓ sendika.io/@{tag} is available!
              </div>
            )}

            {!tag && (
              <div style={{ marginBottom: 18 }}>
                <p style={{ fontSize: 12, color: C.sand, marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>Suggestions:</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['mama.njeri','grace.k','dave.mwangi'].map(s => (
                    <button key={s} onClick={() => setTag(s)} style={{
                      padding: '7px 14px', background: C.white,
                      border: `1px solid ${C.border}`, borderRadius: 8,
                      fontSize: 13, color: C.muted, cursor: 'pointer',
                      fontFamily: "'Outfit',sans-serif", transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = C.gold}
                    onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
                    >@{s}</button>
                  ))}
                </div>
              </div>
            )}

            <p style={{ fontSize: 13, color: C.muted, marginBottom: 20, fontFamily: "'Outfit',sans-serif" }}>
              Your link: <strong style={{ color: C.forest }}>sendika.io/@{tag || '…'}</strong>
            </p>

            <button className="btn-primary"
              onClick={() => tag.length >= 2 && next()}
              disabled={tag.length < 2}
              style={{ width: '100%', padding: 14, borderRadius: 12, fontSize: 15 }}>
              Claim @{tag || 'tag'} →
            </button>
          </div>
        )}

        {/* ── STEP 3: Wallet ── */}
        {step === 3 && (
          <div className="anim-up">
            <h2 className="cormorant" style={{ fontSize: 26, fontWeight: 800, color: C.forest, marginBottom: 6 }}>
              Where should money land?
            </h2>
            <p style={{ fontSize: 14, color: C.muted, marginBottom: 22, fontFamily: "'Outfit',sans-serif", lineHeight: 1.65 }}>
              Every payment auto-converts to KES and arrives here. You can add more wallets and change this later.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
              {WALLETS.map(w => (
                <button key={w} className="w-chip" onClick={() => setWallet(w)} style={{
                  borderColor: wallet === w ? C.gold : C.border,
                  background: wallet === w ? 'rgba(212,168,67,0.08)' : 'transparent',
                  color: wallet === w ? C.forest : C.muted,
                }}>{w}</button>
              ))}
            </div>

            <label style={{ display: 'block', fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
              {wallet} number
            </label>
            <input
              className="field"
              value={walletNum}
              onChange={e => setWalletNum(e.target.value)}
              placeholder={wallet.includes('Bank') ? 'Account number' : '07XX XXX XXX'}
              style={{ marginBottom: 18 }}
            />

            <div style={{ padding: '13px 16px', background: C.creamDark, border: `1px solid ${C.border}`, borderRadius: 11, marginBottom: 22, fontSize: 13, color: C.muted, lineHeight: 1.65, fontFamily: "'Outfit',sans-serif" }}>
              💡 Every payment to <strong style={{ color: C.forest }}>sendika.io/@{tag}</strong> auto-converts to KES and arrives in your {wallet} in under 60 seconds.
            </div>

            <button className="btn-primary"
              onClick={finish}
              disabled={walletNum.length < 6}
              style={{ width: '100%', padding: 15, borderRadius: 12, fontSize: 16, fontWeight: 800 }}>
              🚀 Activate my Sendika link
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
