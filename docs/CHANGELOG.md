# Changelog

All notable changes to Sendika are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [1.1.0] — 2025-03-22

### Fixed
- **Critical build error** — `Dashboard.jsx` used `../constants/colors.js` and
  `../constants/data.js` but lives one directory deeper than other components
  (`src/components/dashboard/`). Corrected to `../../constants/colors.js` and
  `../../constants/data.js`. This caused a RollupError during `vite build` that
  blocked all Vercel deployments from V1.0.
- Confirmed `SignupModal.jsx` (also in a subdirectory) already had correct
  `../../` paths — no change needed there.

---

## [1.0.0] — 2025-03-22

### Overview
Initial release. Full details in git history.

### Added
- Live Rate Calculator in hero with competitor comparison
- Live Transaction Ticker (social proof)
- @Tag claim flow with availability check
- Typewriter headline cycling diaspora + crypto destinations
- OTP-first signup (phone → SMS → @tag → wallet)
- Trust & Security section (CBK license, fund ring-fencing, dispute SLA, support contacts)
- Post-signup Dashboard (balance, payment link, transactions, auto-payout rule)
- Full component separation (14 components across Nav, Landing, Modal, Dashboard)
- 7 Architecture Decision Records in docs/adr/
