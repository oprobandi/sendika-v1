# Sendika V1.0

**Recipient-first fintech for Kenyans to receive money from diaspora and crypto
wallets into M-Pesa, Airtel Money, or bank accounts.**

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Runs at `http://localhost:5173` by default.

---

## Project Structure

```
Sendika-V1.0/
├── index.html                        # Entry HTML
├── vite.config.js                    # Vite + React config
├── package.json
├── docs/
│   ├── CHANGELOG.md                  # Full version history
│   └── adr/
│       ├── ADR-001-color-palette.md
│       ├── ADR-002-typography.md
│       ├── ADR-003-otp-auth.md
│       ├── ADR-004-dashboard.md
│       ├── ADR-005-no-stock-photos.md
│       ├── ADR-006-calculator-ticker.md
│       └── ADR-007-crypto-positioning.md
└── src/
    ├── main.jsx                      # React root
    ├── App.jsx                       # Screen router (landing / dashboard)
    ├── constants/
    │   ├── colors.js                 # Single source of truth for palette
    │   └── data.js                   # Seeded rates, wallets, feed, testimonials
    ├── styles/
    │   └── global.js                 # Global CSS string (fonts, animations, utilities)
    └── components/
        ├── Nav.jsx                   # Fixed top navigation
        ├── Hero.jsx                  # Typewriter headline + @tag claim + social proof
        ├── Calculator.jsx            # Live rate calculator with competitor comparison
        ├── Ticker.jsx                # Scrolling live transaction feed
        ├── HowItWorks.jsx            # 3-step process section
        ├── Features.jsx              # 4 differentiator cards
        ├── TrustSection.jsx          # Security, compliance, support (dark section)
        ├── Wallets.jsx               # Supported wallets + flow diagram
        ├── Testimonials.jsx          # User quotes with authentic initial avatars
        ├── CTASection.jsx            # Full-width forest green conversion section
        ├── Footer.jsx                # Links + CBK license + copyright
        ├── modals/
        │   └── SignupModal.jsx       # OTP → @tag → wallet (3-step signup)
        └── dashboard/
            └── Dashboard.jsx         # Post-signup account screen
```

---

## Architecture

**Stack:** React 18 + Vite 4. No external UI libraries, no routing library in V1.0.
CSS delivered via a global CSS string injected with `dangerouslySetInnerHTML` —
avoids build tooling for CSS modules while keeping styles co-located.

**State:** All state held in `App.jsx` via `useState`. No context or state
management library needed at this scale. V1.1 will introduce React Router.

**Data:** All rates, feed, testimonials and constants in `src/constants/data.js`.
Designed for easy replacement with API calls without changing component code.

**Screen flow:**
```
Landing Page → (signup modal) → Dashboard
                    ↑
              Nav "Claim @tag" / Hero @tag input / CTA buttons
```

---

## Key Design Decisions

See `docs/adr/` for full Architecture Decision Records. Summary:

| Decision | Choice | Why |
|----------|--------|-----|
| Primary color | Forest Green `#0D3B2E` | Trust, stability, Kenya — not risk/orange |
| Auth | OTP (phone + SMS) | M-Pesa-aligned; email/password = Western SaaS |
| Hero right panel | Live calculator | Answers "how much?" — the #1 user question |
| Social proof | Transaction ticker | Live activity > static testimonials |
| Testimonial avatars | Initials only | Stock photos destroy trust when recognised |
| Post-signup screen | Dashboard | Product must show itself working immediately |
| Crypto positioning | Hero + features | Core differentiator — surfaces at every level |

---

## Production Checklist

Before going live, the following are required:

### Authentication
- [ ] Africa's Talking SMS API integration (OTP delivery)
- [ ] Rate limiting: 3 OTP attempts → 30-min cooldown
- [ ] Phone number encryption at rest (AES-256)

### Financial
- [ ] Live FX rate feed (Open Exchange Rates or Safaricom FX endpoint)
- [ ] M-Pesa Daraja API (B2C payout)
- [ ] Airtel Money API
- [ ] Equity Bank / KCB bank transfer API
- [ ] Crypto custody + conversion partner (Yellow Card API recommended)
- [ ] KES liquidity pool with rebalancing logic

### Compliance
- [ ] CBK Payment Service Provider license (full, not sandbox)
- [ ] KYC/AML: ID scan + selfie liveness for limits above KES 150,000/month
- [ ] Chainalysis or equivalent for crypto source screening
- [ ] KDIC-insured ring-fenced trust account

### Infrastructure
- [ ] Backend API (Node.js / Go recommended for latency-sensitive FX)
- [ ] Database (PostgreSQL for transactions, Redis for OTP TTL)
- [ ] Audit logging for all financial operations (CBK requirement)
- [ ] Monitoring: Sentry for errors, Datadog for transaction SLAs

---

## Deployment

**Recommended: Vercel (frontend) + Railway or Render (backend)**

```bash
# Build
npm run build

# Output: dist/ — deploy to Vercel, Netlify, or any static host
```

For Vercel:
```bash
npm i -g vercel
vercel --prod
```

---

## Contributing

1. All new components must import colors from `src/constants/colors.js`
2. All data arrays must live in `src/constants/data.js`
3. No stock photos — see ADR-005
4. New architectural decisions require an ADR in `docs/adr/`
5. All changelog entries must follow the format in `docs/CHANGELOG.md`

---

## License

Private — Sendika Ltd. All rights reserved.
