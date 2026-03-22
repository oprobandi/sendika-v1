# ADR-005: No Stock Photos in Testimonials or Social Proof

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Design, Product, Trust & Safety

---

## Context

PesaPay's design used Unsplash stock photographs next to testimonials attributed
to Kenyan users (Mama Njeri W., Collins Omondi, Shiru Kamau). This was identified
in the comparative design audit as **actively counterproductive for trust**.

The problem: any Kenyan user who recognises a stock photo — or who has seen the
same face on another website, ad, or social post — immediately concludes that:
1. The testimonials are fabricated
2. The company is willing to deceive them
3. The entire product's trustworthiness is in question

This is an especially high-stakes signal failure for a product handling family
remittances. The stakes of the underlying transaction (rent money, school fees,
medical bills) mean that any detected deception triggers immediate abandonment.

---

## Decision

**No stock photographs anywhere in the Sendika product.**

For testimonials and social proof, use:
- Colour-coded initial avatars (first two letters of name, Cormorant font)
- Unique background colours per avatar to create visual differentiation
- Location text (📍 City, Kenya) as the only geographic claim
- A visible attribution disclaimer: *"Names used with permission. We never use
  stock photos or fabricated reviews."*

---

## Rationale

**Option A: Real user photos (target state)**
- Ideal — but requires consent, photography, and legal clearance
- Not achievable in V1.0 prototype phase
- Deferred to V1.2 after beta user acquisition

**Option B: AI-generated faces (rejected)**
- "Uncanny valley" effect is detectable by many users
- Carries same deception risk as stock photos
- Violates authenticity principle

**Option C: Stock photos (rejected — see above)**

**Option D: Initial avatars (chosen)**
- Honest — makes no visual claim it can't support
- Distinctive — colour variation creates differentiation between users
- Scales to any volume without photography infrastructure
- Disclaimer paragraph proactively addresses the "is this real?" question

---

## Consequences

- All TESTIMONIALS data in `constants/data.js` includes `initials` and `color` fields
- `Testimonials.jsx` renders initial avatar — no `<img>` tag for user photos
- Disclaimer text rendered below testimonial grid on every render
- When real user consent is obtained (V1.2), component accepts optional `photoUrl`
  prop — falls back to initials if null/undefined
- Marketing team must never source stock photos for any Sendika landing page,
  ad creative, or social content that portrays "Sendika users"
