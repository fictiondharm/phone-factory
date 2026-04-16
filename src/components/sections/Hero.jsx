import { motion } from "framer-motion"
import { makeWALink } from "../../lib/config"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}
const fadeIn = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
}

const services = [
  { icon: "📱", label: "BUY"         },
  { icon: "💰", label: "SELL"        },
  { icon: "🔄", label: "EXCHANGE"    },
  { icon: "🔧", label: "REPAIR"      },
  { icon: "🎧", label: "ACCESSORIES" },
  { icon: "💻", label: "LAPTOPS"     },
]

const trustItems = [
  { value: "10k+", label: "Devices Sold"      },
  { value: "3",    label: "Bangalore Stores"   },
  { value: "100%", label: "Tested & Certified" },
  { value: "6 mo", label: "Warranty Included"  },
]

const badges = [
  { text: "6-month warranty",   style: { top: "14%",    right: "3%"  }, delay: 0.7 },
  { text: "Instant exchange",   style: { top: "52%",    left: "0%"   }, delay: 1.0 },
  { text: "Top buy-back value", style: { bottom: "16%", right: "5%"  }, delay: 1.3 },
]

const WA_LINK = makeWALink("Hi Phone Factory! I found you online and want to enquire.")

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative", minHeight: "100dvh",
        background: "#FFFFFF",
        overflow: "hidden", display: "flex", alignItems: "center",
      }}
    >

      {/* ── Ambient decorations ──────────────────────────────────────────── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {/* Large warm orange circle (top-right) */}
        <div style={{
          position: "absolute", top: "-15%", right: "-8%",
          width: "580px", height: "580px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234,88,12,0.10) 0%, rgba(251,146,60,0.04) 55%, transparent 75%)",
          filter: "blur(1px)",
        }} />
        {/* Warm cream gradient bottom */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
          background: "linear-gradient(to top, #F9F7F4, transparent)",
        }} />
        {/* Subtle dot grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.5,
        }} />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 10, width: "100%",
        maxWidth: "1400px", margin: "0 auto",
        padding: "136px 80px", boxSizing: "border-box",
      }}>
        <div className="pf-hero-grid">

          {/* ── LEFT ─────────────────────────────────────────────────────── */}
          <motion.div
            variants={container} initial="hidden" animate="show"
            style={{ display: "flex", flexDirection: "column", gap: "28px" }}
          >
            {/* Eyebrow badge */}
            <motion.div variants={fadeUp}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "7px",
                background: "#FFF7ED",
                border: "1px solid #FED7AA",
                borderRadius: "999px", padding: "5px 16px",
                fontSize: "11px", fontFamily: "Outfit, sans-serif",
                color: "#EA580C", letterSpacing: "0.07em",
                textTransform: "uppercase", fontWeight: 700,
              }}>
                <span style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: "#EA580C", display: "inline-block",
                  animation: "pf-pulse 2s ease-in-out infinite",
                }} />
                Bangalore's #1 Certified Pre-Owned Store
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontSize: "clamp(2.6rem, 5vw, 4.8rem)",
                fontWeight: 900, lineHeight: 1.02,
                letterSpacing: "-0.03em", color: "#111111", margin: 0,
              }}
            >
              Buy. Sell.{" "}
              <span style={{ color: "#EA580C" }}>Exchange.</span>
              <br />
              <span style={{
                color: "transparent",
                WebkitTextStroke: "1.5px #111111",
              }}>
                Get Real Value.
              </span>
            </motion.h1>

            {/* Service chips */}
            <motion.div variants={fadeUp} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {services.map(s => (
                <span key={s.label} style={{
                  display: "inline-flex", alignItems: "center", gap: "5px",
                  background: "#F9F7F4",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "6px", padding: "6px 12px",
                  fontFamily: "Outfit, sans-serif", fontSize: "0.75rem",
                  fontWeight: 600, color: "#52525B", letterSpacing: "0.06em",
                }}>
                  <span style={{ fontSize: "0.85rem" }}>{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </motion.div>

            {/* Body text */}
            <motion.div variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <p style={{
                fontFamily: "Outfit, sans-serif", fontSize: "1rem",
                color: "#71717A", lineHeight: 1.7, maxWidth: "50ch", margin: 0,
              }}>
                <span style={{ color: "#111111", fontWeight: 600 }}>Buy</span> certified pre-owned smartphones & laptops at the best prices.{" "}
                <span style={{ color: "#111111", fontWeight: 600 }}>Sell</span> your old device for top buy-back value.{" "}
                <span style={{ color: "#111111", fontWeight: 600 }}>Exchange</span> and upgrade instantly — all under one roof.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: "#22C55E",
                  animation: "pf-pulse 2.2s ease-in-out infinite", flexShrink: 0,
                }} />
                <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.82rem", color: "#71717A" }}>
                  HSR Layout · Dommasandra · Bellandur — Open Daily
                </span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}
            >
              <a
                href="#phones"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "#EA580C", color: "#FFFFFF",
                  fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.95rem",
                  padding: "13px 28px", borderRadius: "8px", textDecoration: "none",
                  transition: "background 0.15s ease, transform 0.12s ease",
                  minHeight: "44px", boxShadow: "0 4px 14px rgba(234,88,12,0.3)",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#C2410C" }}
                onMouseLeave={e => { e.currentTarget.style.background = "#EA580C" }}
                onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.97) translateY(1px)" }}
                onMouseUp={e    => { e.currentTarget.style.transform = "scale(1) translateY(0)" }}
              >
                Browse Phones & Laptops
                <ArrowIcon />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "9px",
                  border: "1.5px solid rgba(0,0,0,0.18)", color: "#111111",
                  background: "#FFFFFF",
                  fontFamily: "Outfit, sans-serif", fontWeight: 500, fontSize: "0.95rem",
                  padding: "13px 28px", borderRadius: "8px", textDecoration: "none",
                  transition: "border-color 0.15s ease, background 0.15s ease, transform 0.12s ease",
                  minHeight: "44px",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.35)"; e.currentTarget.style.background = "#F9F7F4" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.18)"; e.currentTarget.style.background = "#FFFFFF" }}
                onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.97)" }}
                onMouseUp={e    => { e.currentTarget.style.transform = "scale(1)" }}
              >
                <WAIcon /> Get Instant Quote
              </a>
            </motion.div>

            {/* Trust stats */}
            <motion.div
              variants={fadeUp}
              style={{
                display: "flex", flexWrap: "wrap", gap: "28px",
                borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "20px",
              }}
            >
              {trustItems.map(t => (
                <div key={t.label} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontWeight: 900, fontSize: "1.45rem",
                    color: "#111111", lineHeight: 1,
                  }}>{t.value}</span>
                  <span style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "0.73rem", color: "#A1A1AA", letterSpacing: "0.02em",
                  }}>{t.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Visual ─────────────────────────────────────────────── */}
          <motion.div
            variants={fadeIn} initial="hidden" animate="show"
            className="pf-hero-visual"
            style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "520px" }}
          >
            {/* Phone mockup */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "relative", width: "210px", zIndex: 2 }}
            >
              <div style={{
                border: "1.5px solid rgba(0,0,0,0.1)",
                borderRadius: "32px", overflow: "hidden",
                background: "#F2F0ED",
                boxShadow: "0 40px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
                aspectRatio: "9/19",
                display: "flex", flexDirection: "column",
              }}>
                {/* Notch pill */}
                <div style={{
                  margin: "10px auto 0", width: "56px", height: "9px",
                  background: "rgba(0,0,0,0.08)", borderRadius: "999px",
                  flexShrink: 0,
                }} />
                {/* Screen area — clean neutral with logo centered */}
                <div style={{
                  flex: 1,
                  marginTop: "6px",
                  background: "#111111",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  overflow: "hidden",
                }}>
                  <img
                    src="/logo.png"
                    alt="Phone Factory"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </div>
              {/* Ring halos */}
              <div aria-hidden="true" style={{
                position: "absolute", inset: "-22px", borderRadius: "50%",
                border: "1px solid rgba(234,88,12,0.22)", zIndex: -1,
              }} />
              <div aria-hidden="true" style={{
                position: "absolute", inset: "-54px", borderRadius: "50%",
                border: "1px solid rgba(234,88,12,0.10)", zIndex: -1,
              }} />
              <div aria-hidden="true" style={{
                position: "absolute", inset: "-84px", borderRadius: "50%",
                border: "1px solid rgba(234,88,12,0.05)", zIndex: -1,
              }} />
            </motion.div>

            {/* "Open now" badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute", top: "8%", left: "4%", zIndex: 3,
                background: "#F0FDF4",
                border: "1px solid #BBF7D0",
                borderRadius: "10px", padding: "10px 14px",
                display: "flex", alignItems: "center", gap: "8px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
              }}
            >
              <span style={{
                width: "7px", height: "7px", borderRadius: "50%",
                background: "#22C55E",
                animation: "pf-pulse 2.2s ease-in-out infinite", flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.78rem",
                color: "#15803D", fontWeight: 600, whiteSpace: "nowrap",
              }}>
                Open now · All 3 branches
              </span>
            </motion.div>

            {/* Floating info badges */}
            {badges.map(b => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: b.delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "absolute", ...b.style, zIndex: 3,
                  background: "rgba(255,255,255,0.92)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "10px", padding: "10px 16px",
                  display: "flex", alignItems: "center", gap: "9px",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                }}
              >
                <span style={{
                  width: "7px", height: "7px", borderRadius: "50%",
                  background: "#EA580C", flexShrink: 0,
                }} />
                <span style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.78rem",
                  color: "#111111", fontWeight: 500,
                }}>{b.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        style={{
          position: "absolute", bottom: "28px", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
        }}
      >
        <span style={{
          fontFamily: "Outfit, sans-serif", fontSize: "0.68rem",
          color: "#C4C4C4", letterSpacing: "0.1em", textTransform: "uppercase",
        }}>scroll</span>
        <div style={{
          width: "1px", height: "32px",
          background: "linear-gradient(to bottom, #A1A1AA, transparent)",
          animation: "pf-scrollbar 2.4s ease-in-out infinite",
        }} />
      </motion.div>

      <style>{`
        .pf-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 60px;
        }
        @media (max-width: 1023px) {
          .pf-hero-grid { grid-template-columns: 1fr !important; }
          .pf-hero-visual { display: none !important; }
          #home > div { padding: 136px 24px 72px !important; }
        }
      `}</style>
    </section>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}
function WAIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
