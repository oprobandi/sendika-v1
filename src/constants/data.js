// All static data and seed content centralised here for easy CMS migration.

export const RATES = {
  USD: 129.4,
  GBP: 164.2,
  EUR: 140.1,
  AED: 35.2,
  CAD: 95.8,
};

export const WALLETS = ["M-Pesa", "Airtel Money", "Equity Bank", "KCB", "T-Kash"];

export const CRYPTO_SOURCES = ["USDT", "USDC", "BTC", "ETH"];
export const FIAT_SOURCES   = ["USD", "GBP", "EUR", "AED", "CAD", "Wise", "PayPal", "Bank Wire"];

export const FEED = [
  { flag: "🇺🇸", country: "USA",       tag: "@amina.k",    amount: "KES 12,400", ago: "2s",  via: "USD"  },
  { flag: "🇬🇧", country: "UK",        tag: "@david.njeru", amount: "KES 8,750",  ago: "14s", via: "GBP"  },
  { flag: "🇦🇪", country: "UAE",       tag: "@fatuma",      amount: "KES 31,200", ago: "1m",  via: "AED"  },
  { flag: "🇨🇦", country: "Canada",    tag: "@wanjiku.m",   amount: "KES 18,900", ago: "3m",  via: "CAD"  },
  { flag: "🇩🇪", country: "Germany",   tag: "@brian.o",     amount: "KES 5,600",  ago: "5m",  via: "EUR"  },
  { flag: "🇦🇺", country: "Australia", tag: "@grace.k",     amount: "KES 22,100", ago: "7m",  via: "AUD"  },
  { flag: "₿",  country: "Bitcoin",   tag: "@mwenda.j",    amount: "KES 45,800", ago: "9m",  via: "USDT" },
];

// ADR-005: No stock photos in testimonials — authentic initials/avatars only.
export const TESTIMONIALS = [
  {
    q: "My nephew in Atlanta sends rent every month via my @tag. No more Western Union queues. It's in M-Pesa before I finish my chai.",
    name: "Mama Njeri W.", loc: "Nairobi", initials: "NW", color: "#1A5C45",
  },
  {
    q: "Freelancing for clients in London used to mean a week of bank delays. Now my invoice gets paid to my @tag and I see the M-Pesa ping instantly.",
    name: "Collins Omondi", loc: "Mombasa", initials: "CO", color: "#2E7D5A",
  },
  {
    q: "I hold USDT for savings. Converting it straight to M-Pesa without P2P risks is exactly what I had been waiting for. Two minutes, every time.",
    name: "Shiru Kamau", loc: "Kisumu", initials: "SK", color: "#0D3B2E",
  },
];

export const TYPE_WORDS = ["abroad", "the USA", "the UK", "Dubai", "Canada", "your crypto wallet", "Australia"];

export const TRUST_ITEMS = [
  {
    icon: "🏛️",
    title: "CBK Sandbox Licensed",
    desc: "Operating under the Central Bank of Kenya's National Payments Strategy 2022–2025 sandbox. License no. CBK/PSP/2025/0142.",
  },
  {
    icon: "🔐",
    title: "256-bit Encryption",
    desc: "All transactions encrypted end-to-end. Your wallet numbers and personal data are never stored in plain text.",
  },
  {
    icon: "📞",
    title: "Human Support — Always",
    desc: "WhatsApp: +254 700 000 000. Phone: 0800 723 454 (toll-free). Available Mon–Sat, 7am–10pm EAT.",
  },
  {
    icon: "⚖️",
    title: "Clear Dispute Process",
    desc: "Any failed or delayed transaction is reviewed within 2 hours and refunded within 24 hours. No runaround.",
  },
  {
    icon: "💼",
    title: "Funds Ring-Fenced",
    desc: "Customer funds held in a dedicated trust account at Equity Bank, separate from operating capital. KDIC insured.",
  },
  {
    icon: "📋",
    title: "No Hidden Fees",
    desc: "0.8% flat fee. Live mid-market FX rate. No weekend surcharges, no minimum transfer fees, no withdrawal charges.",
  },
];
