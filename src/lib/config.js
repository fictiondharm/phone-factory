// ── Phone Factory — Central Config ─────────────────────────────────────────
// Update WA_NUMBER once here and it reflects everywhere on the site.

export const WA_NUMBER = "919845332442"   // ← replace with real WhatsApp number
export const PHONE_DISPLAY = "+91 9845332442" // ← replace with display number
export const EMAIL = "hello@phonefactory.in"
export const IG_HANDLE = "@phonefactory_blr"
export const IG_URL = "https://instagram.com/phonefactory_blr"

export const makeWALink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
