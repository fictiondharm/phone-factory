import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { makeWALink } from "../../lib/config"

const links = [
  { label: "Services", href: "#services"  },
  { label: "Phones",   href: "#phones"    },
  { label: "Branches", href: "#branches"  },
  { label: "Contact",  href: "#contact"   },
]

const WA_LINK = makeWALink("Hi Phone Factory! I want to enquire about a phone.")

export default function Navbar() {
  const [scrolled,      setScrolled] = useState(false)
  const [menuOpen,      setMenuOpen] = useState(false)
  const [activeSection, setActive]   = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }) },
      { threshold: 0.35 }
    )
    document.querySelectorAll("section[id]").forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <header
        style={{
          position: "fixed", top: 40, left: 0, right: 0, zIndex: 100,
          transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
          background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div style={{
          maxWidth: "1400px", margin: "0 auto", padding: "0 48px",
          height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>

          {/* Logo */}
          <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "#EA580C", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <PhoneIcon />
            </div>
            <span style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800, fontSize: "1.1rem", color: "#111111", letterSpacing: "-0.02em",
            }}>
              Phone <span style={{ color: "#EA580C" }}>Factory</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "36px" }} className="pf-desktop-nav">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.9rem", fontWeight: 500,
                  textDecoration: "none",
                  color: activeSection === l.href.slice(1) ? "#111111" : "#71717A",
                  transition: "color 0.2s ease", position: "relative", paddingBottom: "2px",
                }}
              >
                {l.label}
                {activeSection === l.href.slice(1) && (
                  <motion.div
                    layoutId="nav-underline"
                    style={{
                      position: "absolute", bottom: "-2px", left: 0, right: 0,
                      height: "1.5px", background: "#EA580C", borderRadius: "999px",
                    }}
                  />
                )}
              </a>
            ))}

            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "7px",
                background: "#EA580C", color: "#FFFFFF",
                fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.85rem",
                padding: "9px 20px", borderRadius: "8px", textDecoration: "none",
                transition: "background 0.15s ease, transform 0.12s ease",
                minHeight: "44px",
                boxShadow: "0 2px 8px rgba(234,88,12,0.25)",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#C2410C" }}
              onMouseLeave={e => { e.currentTarget.style.background = "#EA580C" }}
              onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.97)" }}
              onMouseUp={e    => { e.currentTarget.style.transform = "scale(1)" }}
            >
              <WAIcon />
              WhatsApp
            </a>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(p => !p)}
            className="pf-hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "8px", display: "none", flexDirection: "column",
              gap: "5px", alignItems: "center", justifyContent: "center",
            }}
          >
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}   style={{ display: "block", width: "22px", height: "1.5px", background: "#111111", borderRadius: "999px", transformOrigin: "center" }} />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }}                         style={{ display: "block", width: "22px", height: "1.5px", background: "#111111", borderRadius: "999px" }} />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }} style={{ display: "block", width: "22px", height: "1.5px", background: "#111111", borderRadius: "999px", transformOrigin: "center" }} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed", top: "104px", left: 0, right: 0, zIndex: 99,
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
              padding: "24px", display: "flex", flexDirection: "column", gap: "4px",
            }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "1.2rem", fontWeight: 600,
                  color: "#111111", textDecoration: "none",
                  padding: "14px 0", borderBottom: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: "16px", display: "flex", alignItems: "center",
                justifyContent: "center", gap: "8px",
                background: "#EA580C", color: "#FFFFFF",
                fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "1rem",
                padding: "14px", borderRadius: "10px", textDecoration: "none", minHeight: "44px",
              }}
            >
              <WAIcon />
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .pf-desktop-nav { display: none !important; }
          .pf-hamburger   { display: flex !important; }
          header > div    { padding: 0 20px !important; }
        }
      `}</style>
    </>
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
function WAIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
