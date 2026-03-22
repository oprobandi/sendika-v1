# ADR-003: OTP-First Authentication Over Email/Password

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Product, Engineering, Design

---

## Context

The original Sendika V0 prototype used a standard email address + password signup
form. This is the default pattern for Western SaaS products.

Kenyan fintech context requires re-evaluation:

- **M-Pesa** authenticates via phone number + PIN — never email
- **Equity Bank**, **KCB**, **NCBA mobile apps** all use phone OTP as primary auth
- **Kenyans are conditioned** to associate "enter your phone number → receive SMS"
  with legitimate financial services
- Email is not universally used as a primary identity in Kenya — many users have
  a phone number they've held for 10+ years but rotate email addresses
- Email/password invites password reuse, phishing, and account recovery friction
  that erodes trust in a money product

---

## Decision

**Primary authentication: Kenyan phone number (+254) → SMS OTP → verified.**
Email is optional and collected post-onboarding for receipts only.

Signup flow:
1. Phone number input (🇰🇪 +254 prefix always shown)
2. "Send verification SMS" button
3. 6-digit OTP input (large, centered, Cormorant font for visual weight)
4. Verification → proceed to @tag and wallet steps

---

## Rationale

- Removes the email/password pattern that signals "Western SaaS" rather than
  "Kenyan financial service"
- Phone number = the same identifier as M-Pesa — creates continuity of trust
- OTP UX is familiar — every Kenyan with an M-Pesa account has done this flow
- Reduces account recovery complexity (no "forgot password" for a money app)
- Phone number serves dual purpose: auth identity + default payout wallet lookup

---

## Production Implementation Notes

This prototype simulates OTP (sets `otpSent = true` on button click, accepts any
6-digit input). Production requires:

**Option A — Africa's Talking SMS API (recommended)**
- Kenyan-founded, excellent local delivery rates
- Direct integration with Safaricom, Airtel, Telkom Kenya
- Cost: ~KES 0.3–0.8 per SMS
- Docs: https://africastalking.com/sms

**Option B — Safaricom Daraja OTP**
- Native Safaricom integration — highest delivery rate on Safaricom numbers
- Requires M-Pesa API partnership agreement
- Docs: https://developer.safaricom.co.ke

**Option C — Twilio Verify**
- Global fallback for non-Kenyan diaspora senders who also sign up
- Higher cost (~$0.05/verification) but reliable globally

---

## Consequences

- Backend must store phone + hashed OTP with 10-minute TTL
- Rate limiting: max 3 OTP attempts before 30-minute coolback
- International numbers: diaspora senders can sign up with +1, +44 etc — these
  fall through to Twilio Verify (Option C)
- Privacy: phone numbers are PII — must be encrypted at rest (AES-256)
- CBK KYC requirement: phone verification is step 1 only; full KYC (ID scan,
  selfie liveness) required before wallet limits above KES 150,000/month
