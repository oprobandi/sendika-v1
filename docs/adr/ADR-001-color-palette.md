# ADR-001: Color Palette — Forest Green & Warm Gold

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Design Lead

---

## Context

A fintech targeting Kenyan users handling diaspora remittances and crypto
conversions needs a color system that communicates:

1. **Trust and stability** — people are routing family income through this product
2. **Cultural relevance** — must feel Kenyan, not like a generic Western SaaS
3. **Premium but approachable** — not cold fintech blue, not playful consumer app

Two palette options were evaluated against a competitor design (PesaPay) using
Terra/Orange as primary:

| Palette | Primary | Accent | Base |
|---------|---------|--------|------|
| Option A (Chosen) | Forest Green `#0D3B2E` | Warm Gold `#D4A843` | Cream `#FAF6EE` |
| Option B (PesaPay) | Terra/Orange `#C1440E` | Brass `#9A6B2E` | Cream `#FAF6F0` |

---

## Decision

**Use Forest Green (`#0D3B2E`) as primary, Warm Gold (`#D4A843`) as accent,
Cream (`#FAF6EE`) as base.**

---

## Rationale

**Against Terra/Orange:**
- Red-adjacent hues carry subconscious risk, danger, and urgency associations
  that are counterproductive in a financial trust context
- Orange is more common in consumer/FMCG brands (Airtel, M-Shwari campaigns)
  — reduces perceived institutional weight

**For Forest Green:**
- Green is the universal financial color (money, growth, go/safe signals)
- References Kenya's natural landscape — forests, tea estates, flag — without
  being literal or tokenistic
- Deep forest green (`#0D3B2E`) reads as premium/institutional, not commodity fintech

**For Warm Gold:**
- Connotes prosperity, value, premium tier
- Avoids cold yellow; the warmth bridges green's formality with approachability
- Works at small sizes (icons, badges) without becoming garish

**For Cream base:**
- Warmer than pure white — reduces clinical harshness for what is an emotionally
  significant transaction category (family money)
- Distinguishes from cold-blue fintech backgrounds

---

## Consequences

- All new components must import from `src/constants/colors.js` — no inline hex values
- Gold must never appear on cream below 14px — fails WCAG AA contrast
- Forest on cream passes WCAG AA at all tested sizes
- Red/danger states (`C.danger`) use a muted terra only for error indicators,
  never as a primary brand color
