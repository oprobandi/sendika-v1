# ADR-006: Live Calculator & Transaction Ticker as Primary Hero Content

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Product, Design

---

## Context

Sendika V0 placed a static phone card mockup in the hero alongside marketing copy.
The comparative audit identified this as the single most significant functional gap
versus PesaPay, which used a live rate calculator in the same position.

User research analogy: in any remittance product, the first question a potential
user asks — before they care about brand, design, or features — is:

> "How much will my family actually receive if I send X?"

A static mockup cannot answer this. A calculator can.

---

## Decision

**Replace the static phone mockup with the live rate Calculator component.
Add a live Transaction Ticker immediately below the hero.**

---

## Calculator Spec

| Feature | Implementation |
|---------|---------------|
| Currency selector | USD, GBP, EUR, AED, CAD |
| Amount input | Number input, min 1 |
| Rate display | Seeded RATES + ±0.28 jitter every 3.8s with flash animation |
| Comparison rows | Sendika (winner) vs Bank Wire vs Western Union |
| Savings callout | "Your family receives KES X more than a bank transfer" |
| Fee transparency | "0.8% flat · Live mid-market rate · No hidden charges" |
| CTA | "Get your Sendika @tag →" — routes to signup |

**Competitor comparison rationale:** Showing the delta against Bank Wire and
Western Union is more persuasive than showing Sendika's rate alone. The user's
reference point is the method they currently use — making the comparison explicit
removes the mental calculation step and delivers the value prop in one line.

---

## Ticker Spec

| Feature | Implementation |
|---------|---------------|
| Data source | FEED array in `constants/data.js` (6 unique entries, duplicated for loop) |
| Animation | CSS `translateX` ticker, 44s loop, pauses on hover |
| Content per item | Flag + country, amount, @tag, payment rail, time ago |
| Background | `C.forest` with gold amount highlight |
| Purpose | Social proof — "is this real? are actual people using this?" |

**Why ticker > testimonials for social proof:** A testimonial paragraph is a
static, unverifiable claim. A scrolling feed of timestamped transactions (even
seeded) creates a visceral sense of live activity. It mirrors the "M-Pesa
transaction confirmed" notification experience that Kenyans already trust.

---

## Consequences

- `Calculator.jsx` is a standalone component importable anywhere (e.g. a future
  dedicated /rates page)
- Rate jitter is cosmetic only — production requires live FX API
- Ticker data is seeded — production requires WebSocket or polling from backend
- Both components increase hero JS weight — acceptable trade-off vs V0 static
  mockup for conversion rate improvement
