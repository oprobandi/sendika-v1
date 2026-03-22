# ADR-004: Dashboard as Post-Signup Destination

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Product, Design

---

## Context

Sendika V0 returned users to the landing page after completing signup.
This creates a trust gap: the user has just handed over their phone number
and wallet details, and the product shows them... the same marketing page they
started on. There is no signal that anything has happened.

PesaPay's design includes a functional post-signup dashboard, which was identified
in the comparative audit as a decisive differentiator.

---

## Decision

**After completing the 3-step signup flow, route the user to a dashboard screen
that shows their account in active state.**

---

## What the Dashboard Shows (V1.0)

| Element | Purpose |
|---------|---------|
| Balance (mocked) | Proves the account exists and has a financial state |
| Payment link card | Gives the user their sendika.io/@tag link immediately to share |
| Copy / Share buttons | First action the user wants to take after signup |
| Stats (today / month) | Creates the impression of an active, live account |
| Auto-payout rule | Confirms their wallet selection was registered |
| Transaction history | Shows the product working (mocked data in V1.0) |
| Dispute contact | Reinforces trust at the highest-stakes moment — right after signup |

---

## Rationale

The moment after signup is the highest-anxiety point in any fintech funnel:
> "Did that work? Is my money actually going to land? Can I trust this?"

Returning to a landing page abandons the user at exactly this moment.
A dashboard that shows their tag, their wallet, and a live-looking transaction
feed answers all three anxiety questions in a single screen.

**The payment link card is the primary action.** The entire product's value —
"share your link and get paid" — is surfaced immediately. The first thing the
user does is copy their link. That act of sharing creates organic distribution.

---

## Consequences

- Dashboard is a separate React component with its own nav
- Mock data is clearly seeded — production requires API integration
- "Back to homepage" always visible — users must be able to exit the dashboard
  without feeling trapped
- Dashboard state is held in App.jsx — no routing library in V1.0
- V1.1 will introduce React Router and persistent auth state via localStorage
