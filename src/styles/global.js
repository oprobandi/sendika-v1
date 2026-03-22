import { C } from '../constants/colors.js';

// Returns the full CSS string injected via <style> in App.jsx
const GlobalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;0,800;1,600;1,700&family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Outfit', sans-serif;
    background: ${C.cream};
    color: ${C.charcoal};
    overflow-x: hidden;
  }
  input, select, button, textarea { font-family: 'Outfit', sans-serif; }
  a { text-decoration: none; color: inherit; }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: ${C.cream}; }
  ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }

  /* Typography helpers */
  .cormorant { font-family: 'Cormorant Garamond', serif; }
  .syne      { font-family: 'Syne', sans-serif; }

  /* Animations */
  @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes modalIn  { from { opacity:0; transform:scale(0.95) translateY(18px); } to { opacity:1; transform:scale(1) translateY(0); } }
  @keyframes pulse    { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.45; transform:scale(0.8); } }
  @keyframes ticker   { 0% { transform:translateX(0); } 100% { transform:translateX(-50%); } }
  @keyframes blink    { 50% { opacity:0; } }
  @keyframes rateFlash { 0%,100% { color:${C.gold}; } 50% { color:${C.goldLight}; } }

  .anim-up  { animation: fadeUp  0.45s cubic-bezier(.16,1,.3,1) forwards; }
  .anim-in  { animation: fadeIn  0.3s ease forwards; }
  .modal-in { animation: modalIn 0.4s cubic-bezier(.34,1.56,.64,1) forwards; }

  /* Cursor blink */
  .cursor::after { content:'|'; animation: blink 1s step-end infinite; color:${C.gold}; }

  /* Live ticker */
  .ticker-outer { overflow:hidden; }
  .ticker-inner { display:flex; width:max-content; animation: ticker 44s linear infinite; }
  .ticker-inner:hover { animation-play-state:paused; }

  /* Buttons */
  .btn-primary {
    background: ${C.forest}; color: ${C.goldLight};
    border: none; cursor: pointer;
    font-family: 'Syne', sans-serif; font-weight: 700;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    background: ${C.forestMid};
    transform: translateY(-1px);
    box-shadow: 0 10px 32px rgba(13,59,46,0.28);
  }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

  .btn-gold {
    background: ${C.gold}; color: ${C.forest};
    border: none; cursor: pointer;
    font-family: 'Syne', sans-serif; font-weight: 700;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .btn-gold:hover { background: ${C.goldLight}; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(212,168,67,0.35); }

  .btn-outline {
    background: transparent; color: ${C.forest};
    border: 1.5px solid rgba(13,59,46,0.3); cursor: pointer;
    font-family: 'Syne', sans-serif; font-weight: 600;
    transition: all 0.2s;
  }
  .btn-outline:hover { border-color: ${C.forest}; background: rgba(13,59,46,0.05); }

  .btn-outline-white {
    background: transparent; color: rgba(255,255,255,0.8);
    border: 1.5px solid rgba(255,255,255,0.25); cursor: pointer;
    font-family: 'Syne', sans-serif; font-weight: 600;
    transition: all 0.2s;
  }
  .btn-outline-white:hover { border-color: rgba(255,255,255,0.65); color: white; }

  /* Cards */
  .card { background: ${C.white}; border: 1px solid ${C.border}; border-radius: 20px; }
  .card-hover { transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; cursor: default; }
  .card-hover:hover { transform: translateY(-3px); box-shadow: 0 14px 44px rgba(13,59,46,0.1); border-color: rgba(212,168,67,0.4); }

  /* Form controls */
  .field {
    width: 100%; padding: 13px 15px;
    background: ${C.cream}; border: 1.5px solid ${C.border};
    border-radius: 11px; font-size: 15px; color: ${C.charcoal};
    outline: none; transition: border-color 0.2s, box-shadow 0.2s;
    font-family: 'Outfit', sans-serif;
  }
  .field:focus { border-color: ${C.gold}; box-shadow: 0 0 0 3px rgba(212,168,67,0.15); }
  .field::placeholder { color: ${C.sand}; }

  /* Tag input compound */
  .tag-wrap {
    display: flex; background: white;
    border: 2px solid ${C.border}; border-radius: 14px;
    overflow: hidden; transition: border-color 0.2s, box-shadow 0.2s;
  }
  .tag-wrap:focus-within { border-color: ${C.gold}; box-shadow: 0 0 0 4px rgba(212,168,67,0.12); }
  .tag-pre {
    padding: 15px 0 15px 16px; color: ${C.forest};
    font-weight: 700; font-size: 16px; white-space: nowrap;
    display: flex; align-items: center; font-family: 'Syne', sans-serif;
  }
  .tag-in {
    flex: 1; border: none; background: transparent;
    outline: none; padding: 15px 8px; font-size: 16px;
    color: ${C.charcoal}; min-width: 0; font-family: 'Outfit', sans-serif;
  }

  /* Section labels */
  .eyebrow {
    font-family: 'Syne', sans-serif; font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase; color: ${C.gold};
  }

  /* Wallet chips */
  .w-chip {
    padding: 10px 16px; border-radius: 40px; font-size: 13px;
    font-weight: 600; cursor: pointer;
    transition: all 0.18s; font-family: 'Syne', sans-serif; border: 1.5px solid;
  }
  .w-chip:hover { transform: translateY(-1px); }

  /* Live dot */
  .live-dot {
    display: inline-block; width: 8px; height: 8px;
    border-radius: 50%; background: ${C.success};
    animation: pulse 1.6s ease-in-out infinite; flex-shrink: 0;
  }

  /* Grain overlay */
  .grain::after {
    content:''; position:absolute; inset:0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");
    pointer-events:none; border-radius:inherit; z-index:0;
  }
  .grain > * { position: relative; z-index: 1; }

  /* Responsive */
  @media (max-width: 900px) {
    .hero-grid   { grid-template-columns: 1fr !important; }
    .three-col   { grid-template-columns: 1fr !important; }
    .two-col     { grid-template-columns: 1fr !important; }
    .stats-row   { grid-template-columns: 1fr 1fr !important; }
    .trust-grid  { grid-template-columns: 1fr 1fr !important; }
    .nav-links   { display: none !important; }
  }
  @media (max-width: 560px) {
    .trust-grid  { grid-template-columns: 1fr !important; }
    .stats-row   { grid-template-columns: 1fr !important; }
    .modal-box   { border-radius: 20px 20px 0 0 !important; align-self: flex-end !important; }
  }
`;

export default GlobalCSS;
