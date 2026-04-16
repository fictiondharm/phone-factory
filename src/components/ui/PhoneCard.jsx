import { useState, useCallback } from "react"
import { motion } from "framer-motion"

// Build a safe fallback chain for Google Drive images
// Attempt 1: thumbnail?sz=w600  (primary, set by sheets.js — designed for img embedding)
// Attempt 2: uc?export=view     (fallback — may work if thumbnail fails)
// Attempt 3: emoji placeholder
function useDriveImageFallback(initialSrc) {
  const [src, setSrc] = useState(initialSrc)
  const [attempt, setAttempt] = useState(0)

  const handleError = useCallback((e) => {
    const el = e.currentTarget

    if (attempt === 0 && src && src.includes("drive.google.com/thumbnail")) {
      // Attempt 2: switch to uc?export=view
      const idMatch = src.match(/[?&]id=([a-zA-Z0-9_-]+)/)
      if (idMatch) {
        setAttempt(1)
        setSrc(`https://drive.google.com/uc?export=view&id=${idMatch[1]}`)
        return
      }
    }

    // Final fallback: emoji placeholder
    el.style.display = "none"
    const parent = el.parentElement
    if (parent) {
      parent.style.background = "#F2F0ED"
      const name = el.alt || ""
      const ph = document.createElement("div")
      ph.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#A1A1AA"
      ph.innerHTML = `<span style="font-size:2rem">📱</span><span style="font-family:Outfit,sans-serif;font-size:0.75rem">${name}</span>`
      parent.appendChild(ph)
    }
  }, [src, attempt])

  return [src, handleError]
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function conditionClass(condition) {
  if (!condition) return "pf-badge-good"
  const c = condition.toLowerCase()
  if (c === "like new")  return "pf-badge-likenew"
  if (c === "excellent") return "pf-badge-excellent"
  if (c === "fair")      return "pf-badge-fair"
  return "pf-badge-good"
}

function WAIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

// ── DriveImg ─────────────────────────────────────────────────────────────────
// Renders a phone image with Drive fallback chain: uc → thumbnail → emoji
// flat=true  → just the <img>, caller provides the wrapper div (used in StandardCard)
// featured   → absolute-positioned img inside caller's relative div
// default    → wraps img in its own relative div
function DriveImg({ phone, hovered, aspectRatio = "4/3", featured = false, flat = false }) {
  const [src, handleError] = useDriveImageFallback(phone.image)

  const coverStyle = {
    width: "100%", height: "100%", objectFit: "cover",
    display: "block",
  }

  const imgStyle = featured
    ? { ...coverStyle, transition: "transform 0.5s ease", transform: hovered ? "scale(1.04)" : "scale(1)", position: "absolute", inset: 0 }
    : { ...coverStyle, transition: "transform 0.4s ease", transform: hovered ? "scale(1.06)" : "scale(1)" }

  const img = (
    <img
      key={src}
      src={src}
      alt={phone.name}
      loading="lazy"
      onError={handleError}
      style={imgStyle}
    />
  )

  if (featured || flat) return img

  return (
    <div style={{ position: "relative", aspectRatio, overflow: "hidden", background: "#F2F0ED" }}>
      {img}
    </div>
  )
}

// ── Standard Card ─────────────────────────────────────────────────────────────
function StandardCard({ phone, waLink, onOpenModal }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenModal && onOpenModal(phone)}
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") onOpenModal && onOpenModal(phone) }}
      style={{
        background: "#FFFFFF",
        border: hovered ? "1px solid rgba(234,88,12,0.3)" : "1px solid rgba(0,0,0,0.07)",
        borderTop: hovered ? "2px solid #EA580C" : "2px solid transparent",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        transition: "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 12px 40px rgba(0,0,0,0.13), 0 4px 16px rgba(234,88,12,0.06)"
          : "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)",
        outline: "none",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "#F2F0ED" }}>
        <DriveImg phone={phone} hovered={hovered} aspectRatio="4/3" flat />

        {/* Condition badge */}
        <span
          className={conditionClass(phone.condition)}
          style={{
            position: "absolute", top: "12px", left: "12px",
            fontFamily: "Outfit, sans-serif", fontSize: "0.7rem", fontWeight: 700,
            padding: "4px 10px", borderRadius: "999px",
            border: "0.5px solid",
            letterSpacing: "0.04em",
          }}
        >
          {phone.condition}
        </span>

        {/* "View Details" hover strip */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "52px",
          background: "linear-gradient(to top, rgba(0,0,0,0.55), transparent)",
          display: "flex", alignItems: "flex-end", justifyContent: "center",
          paddingBottom: "10px",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.25s ease",
          pointerEvents: "none",
        }}>
          <span style={{
            fontFamily: "Outfit, sans-serif", fontSize: "0.75rem", fontWeight: 700,
            color: "#FFFFFF", letterSpacing: "0.06em",
          }}>
            View Details →
          </span>
        </div>

        {/* Sold Out overlay */}
        {!phone.available && (
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(255,255,255,0.75)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.82rem", fontWeight: 700,
              color: "#52525B", letterSpacing: "0.08em", textTransform: "uppercase",
              background: "#F2F0ED", padding: "6px 16px", borderRadius: "999px",
              border: "1px solid rgba(0,0,0,0.1)",
            }}>Sold Out</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
        <div>
          <span style={{
            fontFamily: "Outfit, sans-serif", fontSize: "0.7rem", color: "#A1A1AA",
            textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600,
          }}>
            {phone.brand}
          </span>
          <h3 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "1.05rem", fontWeight: 800,
            color: "#111111", margin: "4px 0 0", letterSpacing: "-0.01em", lineHeight: 1.25,
          }}>
            {phone.name}
          </h3>
          {/* EMI badge — always takes same space; invisible placeholder when not available */}
          <span style={{
            display: "inline-block", marginTop: "5px",
            fontFamily: "Outfit, sans-serif", fontSize: "0.65rem", fontWeight: 700,
            color: "#15803D", background: phone.emi ? "#F0FDF4" : "transparent",
            border: phone.emi ? "0.5px solid #BBF7D0" : "0.5px solid transparent",
            padding: "2px 8px", borderRadius: "999px",
            visibility: phone.emi ? "visible" : "hidden",
          }}>
            EMI Available
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: "4px" }}>
          <span style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "1.3rem", fontWeight: 900, color: "#111111", lineHeight: 1,
          }}>
            {phone.price}
          </span>

          <a
            href={phone.available ? waLink : undefined}
            target={phone.available ? "_blank" : undefined}
            rel="noreferrer"
            onClick={e => {
              e.stopPropagation()
              if (!phone.available) e.preventDefault()
            }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: phone.available ? "#EA580C" : "#F2F0ED",
              color: phone.available ? "#FFFFFF" : "#A1A1AA",
              fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.82rem",
              padding: "9px 16px", borderRadius: "8px", textDecoration: "none",
              transition: "background 0.15s ease",
              cursor: phone.available ? "pointer" : "not-allowed",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => { if (phone.available) e.currentTarget.style.background = "#C2410C" }}
            onMouseLeave={e => { if (phone.available) e.currentTarget.style.background = "#EA580C" }}
          >
            <WAIcon />
            {phone.available ? "Enquire" : "Unavailable"}
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Featured Card ─────────────────────────────────────────────────────────────
function FeaturedCard({ phone, waLink, onOpenModal }) {
  const [hovered, setHovered] = useState(false)

  const quickSpecs = [
    phone.ram     && { label: "RAM",     value: phone.ram     },
    phone.storage && { label: "Storage", value: phone.storage },
    phone.battery && { label: "Battery", value: phone.battery },
  ].filter(Boolean)

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#FFFFFF",
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: "20px",
        overflow: "hidden",
        display: "grid",
        cursor: "pointer",
        boxShadow: hovered
          ? "0 24px 64px rgba(0,0,0,0.14), 0 8px 24px rgba(234,88,12,0.08)"
          : "0 16px 48px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
      className="pf-featured-card"
      onClick={() => onOpenModal && onOpenModal(phone)}
    >
      {/* Image side — featured */}
      <div style={{ position: "relative", background: "#F2F0ED", overflow: "hidden", minHeight: "340px" }}>
        <DriveImg phone={phone} hovered={hovered} featured />

        {/* FEATURED badge */}
        <div style={{
          position: "absolute", top: "16px", left: "16px",
          background: "#EA580C", color: "#FFFFFF",
          fontFamily: "Outfit, sans-serif", fontSize: "0.68rem", fontWeight: 800,
          padding: "5px 12px", borderRadius: "999px",
          letterSpacing: "0.1em", textTransform: "uppercase",
        }}>
          ⭐ Featured Pick
        </div>

        {/* Condition badge */}
        <span
          className={conditionClass(phone.condition)}
          style={{
            position: "absolute", top: "16px", right: "16px",
            fontFamily: "Outfit, sans-serif", fontSize: "0.7rem", fontWeight: 700,
            padding: "4px 12px", borderRadius: "999px", border: "0.5px solid",
          }}
        >
          {phone.condition}
        </span>
      </div>

      {/* Details side */}
      <div style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "20px", justifyContent: "center" }}>
        <div>
          <span style={{
            fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em", color: "#EA580C",
            display: "block", marginBottom: "8px",
          }}>
            {phone.brand} · {phone.type}
          </span>
          <h3 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(1.7rem, 2.8vw, 2.3rem)", fontWeight: 900,
            color: "#111111", lineHeight: 1.1, letterSpacing: "-0.03em", margin: 0,
          }}>
            {phone.name}
          </h3>
        </div>

        {/* Price */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
          <span style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(1.9rem, 3vw, 2.5rem)", fontWeight: 900,
            color: "#EA580C", lineHeight: 1,
          }}>
            {phone.price}
          </span>
          {phone.warranty && (
            <span style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.78rem", color: "#15803D",
              background: "#F0FDF4", border: "0.5px solid #BBF7D0",
              padding: "3px 10px", borderRadius: "999px", fontWeight: 600,
            }}>
              🛡 {phone.warranty} Warranty
            </span>
          )}
        </div>

        {/* EMI line — only shown if emi: true in sheet */}
        {phone.emi && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "-4px" }}>
            <span style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.75rem", fontWeight: 600,
              color: "#15803D", background: "#F0FDF4",
              border: "0.5px solid #BBF7D0",
              padding: "3px 12px", borderRadius: "999px",
            }}>
              0% EMI Available
            </span>
            <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", color: "#A1A1AA" }}>
              No-cost EMI on select cards
            </span>
          </div>
        )}
        {quickSpecs.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {quickSpecs.map(s => (
              <span key={s.label} style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.8rem", fontWeight: 500,
                background: "#F9F7F4", border: "1px solid rgba(0,0,0,0.08)",
                color: "#52525B", padding: "5px 14px", borderRadius: "999px",
              }}>
                <span style={{ color: "#A1A1AA", marginRight: "4px" }}>{s.label}</span>
                {s.value}
              </span>
            ))}
          </div>
        )}

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px" }} onClick={e => e.stopPropagation()}>
          <button
            onClick={e => { e.stopPropagation(); onOpenModal && onOpenModal(phone) }}
            style={{
              flex: "1 1 140px", display: "inline-flex", alignItems: "center", justifyContent: "center",
              gap: "8px", border: "1.5px solid #EA580C", color: "#EA580C",
              background: "transparent",
              fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.92rem",
              padding: "13px 20px", borderRadius: "10px", cursor: "pointer",
              transition: "background 0.15s ease, color 0.15s ease",
              minHeight: "48px",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#FFF7ED" }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent" }}
          >
            View Full Details
          </button>
          <a
            href={phone.available ? waLink : undefined}
            target="_blank"
            rel="noreferrer"
            onClick={e => e.stopPropagation()}
            style={{
              flex: "1 1 140px", display: "inline-flex", alignItems: "center", justifyContent: "center",
              gap: "8px", background: "#EA580C", color: "#FFFFFF",
              fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.92rem",
              padding: "13px 20px", borderRadius: "10px", textDecoration: "none",
              transition: "background 0.15s ease",
              minHeight: "48px",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#C2410C" }}
            onMouseLeave={e => { e.currentTarget.style.background = "#EA580C" }}
          >
            <WAIcon size={16} /> Enquire on WhatsApp
          </a>
        </div>
      </div>

      <style>{`
        .pf-featured-card { grid-template-columns: 1fr 1.1fr; }
        @media (max-width: 768px) { .pf-featured-card { grid-template-columns: 1fr !important; } }
        .pf-featured-card > div:first-child { min-height: 280px; }
        @media (max-width: 768px) { .pf-featured-card > div:first-child { min-height: 260px; } }
        @media (max-width: 768px) { .pf-featured-card > div:last-child { padding: 24px 24px 28px !important; } }
      `}</style>
    </motion.div>
  )
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function PhoneCard({ phone, waLink, onOpenModal, featured = false }) {
  if (featured) {
    return <FeaturedCard phone={phone} waLink={waLink} onOpenModal={onOpenModal} />
  }
  return <StandardCard phone={phone} waLink={waLink} onOpenModal={onOpenModal} />
}
