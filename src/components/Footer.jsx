import { WA_NUMBER, IG_URL, IG_HANDLE } from "../lib/config"

const NAV_LINKS = [
  { label: "Home",         href: "#home"      },
  { label: "Our Services", href: "#services"  },
  { label: "Phones",       href: "#phones"    },
  { label: "Branches",     href: "#branches"  },
  { label: "Instagram",    href: "#instagram" },
  { label: "Contact",      href: "#contact"   },
]

const STORES = [
  { name: "HSR Layout",  href: "https://maps.google.com/?q=Phone+Factory+HSR+Layout+Bengaluru" },
  { name: "Dommasandra", href: "https://maps.google.com/?q=Phone+Factory+Dommasandra+Bengaluru" },
  { name: "Bellandur",   href: "https://maps.google.com/?q=Phone+Factory+Bellandur+Bengaluru" },
]

const SERVICES = [
  { label: "Buy Pre-Owned Phones",  href: "#phones"  },
  { label: "Buy Pre-Owned Laptops", href: "#phones"  },
  { label: "Sell Your Device",      href: "#contact" },
  { label: "Instant Exchange",      href: "#contact" },
  { label: "Quick Repairs",         href: "#contact" },
  { label: "Accessories",           href: "#phones"  },
]

const SOCIALS = [
  { label: "Instagram", href: IG_URL,                         icon: <IGIcon /> },
  { label: "WhatsApp",  href: `https://wa.me/${WA_NUMBER}`,   icon: <WAIcon /> },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: "#111111",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      padding: "72px 0 0",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px" }}>

        {/* Top grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "48px", paddingBottom: "56px", borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
          className="pf-footer-grid"
        >

          {/* Brand col */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <a href="#home" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: "#EA580C", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <PhoneIcon />
              </div>
              <span style={{
                fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800,
                fontSize: "1.1rem", color: "#FFFFFF", letterSpacing: "-0.02em",
              }}>
                Phone <span style={{ color: "#EA580C" }}>Factory</span>
              </span>
            </a>

            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.85rem",
              color: "#52525B", lineHeight: 1.75, maxWidth: "28ch", margin: 0,
            }}>
              Bengaluru's trusted store for certified pre-owned smartphones & laptops. Buy, sell, exchange & repair — all under one roof.
            </p>

            {/* Socials */}
            <div style={{ display: "flex", gap: "10px" }}>
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  style={{
                    width: "36px", height: "36px", borderRadius: "8px",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#71717A", textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(234,88,12,0.5)"; e.currentTarget.style.color = "#FB923C"; e.currentTarget.style.background = "rgba(234,88,12,0.08)" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#71717A"; e.currentTarget.style.background = "transparent" }}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* WA chat link */}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "rgba(37,211,102,0.1)", border: "0.5px solid rgba(37,211,102,0.2)",
                color: "#86EFAC",
                fontFamily: "Outfit, sans-serif", fontSize: "0.82rem", fontWeight: 600,
                padding: "10px 16px", borderRadius: "8px", textDecoration: "none",
                width: "fit-content", transition: "background 0.15s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(37,211,102,0.18)" }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(37,211,102,0.1)" }}
            >
              <WAIcon /> Chat on WhatsApp
            </a>
          </div>

          <FooterCol title="Quick Links" items={NAV_LINKS} />
          <FooterCol title="Services"    items={SERVICES} />

          {/* Stores col */}
          <div>
            <h4 style={{
              fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.8rem",
              color: "#FFFFFF", letterSpacing: "0.07em", textTransform: "uppercase",
              margin: "0 0 18px",
            }}>
              Our Stores
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {STORES.map(store => (
                <li key={store.name}>
                  <a
                    href={store.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "Outfit, sans-serif", fontSize: "0.87rem",
                      color: "#52525B", textDecoration: "none",
                      display: "flex", alignItems: "center", gap: "7px",
                      transition: "color 0.15s ease",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = "#E4E4E7" }}
                    onMouseLeave={e => { e.currentTarget.style.color = "#52525B" }}
                  >
                    <span style={{ color: "#EA580C", fontSize: "0.75rem" }}>📍</span>
                    {store.name}
                  </a>
                </li>
              ))}
            </ul>

            <div style={{
              marginTop: "28px", padding: "16px",
              background: "rgba(255,255,255,0.04)",
              border: "0.5px solid rgba(255,255,255,0.07)", borderRadius: "10px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                <span style={{ color: "#22C55E", fontSize: "0.7rem" }}>●</span>
                <span style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.75rem",
                  fontWeight: 700, color: "#86EFAC", letterSpacing: "0.05em",
                }}>OPEN DAILY</span>
              </div>
              <p style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.8rem",
                color: "#52525B", margin: 0, lineHeight: 1.65,
              }}>
                Mon – Sun: 9:30 AM – 10:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "12px", padding: "20px 0",
        }}>
          <p style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.78rem", color: "#3F3F46", margin: 0 }}>
            © {year} Phone Factory, Bengaluru. All rights reserved.
          </p>
          <p style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.78rem", color: "#3F3F46", margin: 0 }}>
            Certified Pre-Owned Phones & Laptops · HSR Layout · Dommasandra · Bellandur
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .pf-footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; } }
        @media (max-width: 560px)  { .pf-footer-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 560px)  { footer > div { padding: 0 20px !important; } }
      `}</style>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 style={{
        fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.8rem",
        color: "#FFFFFF", letterSpacing: "0.07em", textTransform: "uppercase",
        margin: "0 0 18px",
      }}>
        {title}
      </h4>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        {items.map(item => (
          <li key={item.label}>
            <a
              href={item.href}
              style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.87rem",
                color: "#52525B", textDecoration: "none", transition: "color 0.15s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#E4E4E7" }}
              onMouseLeave={e => { e.currentTarget.style.color = "#52525B" }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="3"/>
      <circle cx="12" cy="17" r="1" fill="#fff" stroke="none"/>
    </svg>
  )
}
function IGIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function WAIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
