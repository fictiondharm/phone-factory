// ── Festival / Seasonal Theme Hook ────────────────────────────────────────────
// How big sites do festival themes:
//  1. Maintain a "festival calendar" with date windows.
//  2. A hook reads today's date → returns the active theme name + metadata.
//  3. App.jsx sets <main data-theme="diwali"> (or "holi", "default", etc.)
//  4. CSS: [data-theme="diwali"] overrides --accent, --bg-base etc.
//  5. Optional: conditional decorative elements (diyas, confetti) in Hero.
//
// This is exactly how Flipkart, Nykaa, Myntra do it — just a date check +
// CSS token swap. No heavy config. Client can ask you to update dates yearly.

const FESTIVALS = [
  // ── Diwali (approx Oct 15 – Nov 10) ────────────────────────────────────────
  {
    theme: "diwali",
    name: "Diwali",
    check: (m, d) => (m === 10 && d >= 15) || (m === 11 && d <= 10),
    accent: "#F59E0B",          // gold
    bg: "#FFFBEB",
    promo: "🪔 Diwali Dhamaka — ₹3,000 OFF + EMI Available on all devices!",
    badge: "🪔 Diwali Sale is LIVE",
    emoji: "🪔",
  },
  // ── Holi (March — date shifts each year, so cover full month) ──────────────
  {
    theme: "holi",
    name: "Holi",
    check: (m, d) => m === 3 && d >= 1 && d <= 30,   // Mar 1-30 catches all years
    accent: "#EC4899",          // festive pink
    bg: "#FDF2F8",
    promo: "🌈 Holi Hai! ₹3,000 OFF on every device — celebrate with a new phone!",
    badge: "🌈 Holi Special Offer",
    emoji: "🌈",
  },
  // ── Independence Day (Aug 13 – Aug 17) ──────────────────────────────────────
  {
    theme: "national",
    name: "Independence Day",
    check: (m, d) => m === 8 && d >= 13 && d <= 17,
    accent: "#FF9933",          // saffron
    bg: "#FFFAF0",
    promo: "🇮🇳 Independence Day Sale — ₹3,000 OFF + EMI on certified pre-owned phones!",
    badge: "🇮🇳 Independence Day Offer",
    emoji: "🇮🇳",
  },
  // ── Republic Day (Jan 24 – Jan 28) ──────────────────────────────────────────
  {
    theme: "national",
    name: "Republic Day",
    check: (m, d) => m === 1 && d >= 24 && d <= 28,
    accent: "#FF9933",
    bg: "#FFFAF0",
    promo: "🇮🇳 Republic Day Sale — ₹3,000 OFF + No-Cost EMI available!",
    badge: "🇮🇳 Republic Day Deal",
    emoji: "🇮🇳",
  },
  // ── New Year (Dec 28 – Jan 3) ────────────────────────────────────────────────
  {
    theme: "new-year",
    name: "New Year",
    check: (m, d) => (m === 12 && d >= 28) || (m === 1 && d <= 3),
    accent: "#8B5CF6",          // purple party
    bg: "#F5F3FF",
    promo: "🎉 New Year Deal — ₹3,000 OFF + EMI Available on all devices!",
    badge: "🎉 New Year Special",
    emoji: "🎉",
  },
  // ── Navratri (Oct 1 – Oct 14) ───────────────────────────────────────────────
  {
    theme: "navratri",
    name: "Navratri",
    check: (m, d) => m === 10 && d >= 1 && d <= 14,
    accent: "#DC2626",          // vibrant red
    bg: "#FFF1F2",
    promo: "🙏 Navratri Offer — ₹3,000 OFF + Easy EMI on certified phones!",
    badge: "🙏 Navratri Special Offer",
    emoji: "🙏",
  },
]

const DEFAULT_THEME = {
  theme: "default",
  name: null,
  accent: "#EA580C",
  bg: "#F9F7F4",
  promo: "🎉 ₹3,000 OFF on every purchase  ·  No-Cost EMI Available  ·  Open 9:30 AM – 10:00 PM daily",
  badge: null,
  emoji: null,
}

export function useFestivalTheme() {
  const today = new Date()
  const month = today.getMonth() + 1  // 1-12
  const day   = today.getDate()

  const active = FESTIVALS.find(f => f.check(month, day))
  return active ?? DEFAULT_THEME
}
