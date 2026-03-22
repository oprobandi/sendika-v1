# ADR-007: Crypto-to-Mobile-Money as Primary Differentiator

**Date:** 2025-03-22
**Status:** Accepted
**Deciders:** Product, Compliance, Design

---

## Context

Both Sendika V0 and PesaPay (competitor) mention crypto support. However:

- PesaPay lists USDT under "Sources" as one item in an 8-item grid alongside
  PayPal and Bank Wire — it is not differentiated
- Sendika V0 mentioned crypto in features copy but did not surface it prominently
  in the hero, calculator, or wallet flow

The original product concept — the core thesis for why this product is different —
is the seamless crypto-to-M-Pesa bridge. No major Kenyan remittance product has
nailed this UX. This is the defensible moat.

---

## Decision

**Surface crypto as an explicit, named capability at every level of the product.**

Specific implementations:
1. **Hero ticker**: includes a `₿ Mwenda, BTC Wallet → KES 45,800 via USDT · 9m ago`
   entry — crypto is visibly part of the live activity
2. **Headline typewriter**: cycles through `"your crypto wallet"` alongside diaspora
   destinations — crypto senders are an explicit audience in the hero
3. **Features section**: "Crypto → Mobile Money" is feature card #1 with the tag
   "Unique in Kenya"
4. **Wallets section**: Crypto sources (USDT, USDC, BTC, ETH) have their own labelled
   subsection separate from fiat sources
5. **Flow diagram**: includes a BTC wallet → Equity Bank row alongside USD/GBP diaspora
   rows — normalises crypto as a payment method
6. **Dashboard transactions**: includes `₿ Mwenda, BTC Wallet +KES 45,800 via USDT`
   in the transaction history

---

## Compliance Note (Critical)

Crypto operations in Kenya require careful regulatory positioning:

- **CBK Circular (2015)**: CBK cautioned against virtual currencies but did not
  ban them outright — the position has since evolved
- **Capital Markets Authority (CMA)**: As of 2023, CMA is developing a crypto
  regulatory framework under the Virtual Assets Service Providers (VASP) guidelines
- **Current approach**: Position as a conversion/settlement service, not a
  crypto exchange — we receive crypto and immediately convert to KES; we do not
  hold or trade crypto on users' behalf
- **AML/KYC**: All crypto inputs must be screened via Chainalysis or similar
  on-chain analytics for sanctions and mixer exposure before conversion
- **Transaction limits**: Crypto-sourced transactions subject to same CBK
  daily/monthly limits as fiat (KES 300,000/day, KES 1,500,000/month for
  standard KYC tier)

---

## Consequences

- Crypto support creates a distinct user segment (crypto-native Kenyans, diaspora
  who hold stablecoins) that must be addressed in onboarding copy and FAQ
- Liquidity management is a production engineering challenge — requires a KES
  liquidity pool and a crypto custody/conversion partner (e.g. Yellow Card API,
  Fonbnk, or direct exchange API)
- Compliance team must review all crypto-related copy before production launch
- The phrase "crypto wallet" is used in preference to "Bitcoin" or "blockchain"
  in user-facing copy — lower technical barrier, more inclusive of stablecoin users
