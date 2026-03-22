# ADR-002: Typography System

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Design Lead

---

## Context

Typography must do three things simultaneously for Sendika:
1. Signal financial credibility (no playful display fonts)
2. Feel premium and editorial, not generic SaaS
3. Remain highly legible for users on mid-range Android devices at 360–390px widths

---

## Decision

Three-font system:

| Role | Font | Weights Used | Usage |
|------|------|--------------|-------|
| Display / Headlines | Cormorant Garamond | 600, 700, 800 | H1, H2, H3, balance figures |
| UI Labels / Nav / Buttons | Syne | 500, 600, 700, 800 | Nav links, eyebrows, CTAs, tags |
| Body / Inputs / Prose | Outfit | 300, 400, 500, 600 | Paragraphs, form fields, captions |

---

## Rationale

**Cormorant Garamond (Display):**
- Serif editorial feel conveys permanence and trust — the register of banks,
  legal documents, and established institutions
- Italic weight enables expressive headline moments (e.g. *"any currency"*)
  without feeling decorative
- High x-height improves readability at large display sizes
- Free via Google Fonts — no licensing risk

**Syne (UI):**
- Geometric sans with a distinctive character — avoids the "generic fintech"
  problem of Inter or DM Sans which appear in thousands of products
- Excellent at small sizes with tight letter-spacing for uppercase labels/eyebrows
- Pairs well with serif display fonts — the contrast creates visual hierarchy

**Outfit (Body):**
- Clean, highly legible at 13–16px
- Friendly weight distribution — not as sterile as Inter, not as editorial as
  the display choices above
- Works well for form inputs where neutral, low-personality is correct

---

## Rejected Alternatives

| Font | Reason Rejected |
|------|----------------|
| Inter | Overused in fintech/SaaS — zero brand differentiation |
| DM Sans | PesaPay uses this — avoid direct visual similarity |
| Space Grotesk | Overused in African tech startup brand identity 2023–2025 |
| Playfair Display | PesaPay uses this — avoid direct visual similarity |
| Helvetica/Arial | Generic, no character, zero premium signal |

---

## Consequences

- All three fonts loaded from Google Fonts in `styles/global.js` `@import`
- Font loading adds ~120ms on first visit — acceptable for target market
- If network is unreliable, fallback stack: `'Georgia', serif` for display;
  `system-ui, sans-serif` for UI and body
- Cormorant at weights below 500 is too thin on low-contrast screens — minimum
  weight 600 enforced for any text below 18px
