import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { makeWALink, WA_NUMBER } from "../../lib/config"

// ── Icons ──────────────────────────────────────────────────────────────────
function WAIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.29 9.88a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.46-1.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
    </svg>
  )
}
function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}
function ChevronIcon({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "left"
        ? <polyline points="15 18 9 12 15 6" />
        : <polyline points="9 18 15 12 9 6" />}
    </svg>
  )
}

// ── Condition helper ───────────────────────────────────────────────────────
function conditionClass(condition) {
  if (!condition) return "pf-badge-good"
  const c = condition.toLowerCase()
  if (c === "like new")  return "pf-badge-likenew"
  if (c === "excellent") return "pf-badge-excellent"
  if (c === "fair")      return "pf-badge-fair"
  return "pf-badge-good"
}

// ── Spec row data ──────────────────────────────────────────────────────────
const SPEC_LABELS = [
  { key: "ram",     label: "RAM",      emoji: "💾" },
  { key: "storage", label: "Storage",  emoji: "📦" },
  { key: "battery", label: "Battery",  emoji: "🔋" },
  { key: "camera",  label: "Camera",   emoji: "📷" },
  { key: "display", label: "Display",  emoji: "🖥" },
  { key: "color",   label: "Colour",   emoji: "🎨" },
]

// ── Main Component ─────────────────────────────────────────────────────────
export default function PhoneModal({ phone, onClose, onPrev, onNext, current, total }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 640
  )
  const [imgError, setImgError] = useState(false)

  // Reset image error state when phone changes
  useEffect(() => { setImgError(false) }, [phone])

  // Detect mobile
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener("resize", handler)
    return () => window.removeEventListener("resize", handler)
  }, [])

  // Keyboard: ESC to close, ← → to navigate
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape")     onClose()
      if (e.key === "ArrowLeft"  && onPrev) onPrev()
      if (e.key === "ArrowRight" && onNext) onNext()
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [onClose, onPrev, onNext])

  // Body scroll lock
  useEffect(() => {
    document.body.classList.add("pf-modal-open")
    return () => document.body.classList.remove("pf-modal-open")
  }, [])

  const waLink  = makeWALink(
    `Hi Phone Factory! I'm interested in the ${phone.name} (${phone.condition}) listed at ${phone.price}. Is it available?`
  )
  const callLink = `tel:+${WA_NUMBER}`
  const specsToShow = SPEC_LABELS.filter(s => phone[s.key])

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────────────── */}
      <motion.div
        key="pf-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.52)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
        aria-hidden="true"
      />

      {/* ── Prev button (outside panel, on left) ─────────────────────── */}
      {onPrev && (
        <motion.button
          key="pf-modal-prev"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          onClick={onPrev}
          aria-label="Previous device"
          style={{
            position: "fixed", zIndex: 1002,
            top: "50%", left: "clamp(8px, 2vw, 20px)",
            transform: "translateY(-50%)",
            width: "44px", height: "44px", borderRadius: "50%",
            background: "rgba(255,255,255,0.95)",
            border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#111111",
            transition: "background 0.15s ease, transform 0.15s ease",
          }}
          whileHover={{ scale: 1.08, background: "#FFFFFF" }}
          whileTap={{ scale: 0.94 }}
        >
          <ChevronIcon dir="left" />
        </motion.button>
      )}

      {/* ── Next button (outside panel, on right) ────────────────────── */}
      {onNext && (
        <motion.button
          key="pf-modal-next"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          onClick={onNext}
          aria-label="Next device"
          style={{
            position: "fixed", zIndex: 1002,
            top: "50%", right: "clamp(8px, 2vw, 20px)",
            transform: "translateY(-50%)",
            width: "44px", height: "44px", borderRadius: "50%",
            background: "rgba(255,255,255,0.95)",
            border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#111111",
          }}
          whileHover={{ scale: 1.08, background: "#FFFFFF" }}
          whileTap={{ scale: 0.94 }}
        >
          <ChevronIcon dir="right" />
        </motion.button>
      )}

      {/* ── Panel ─────────────────────────────────────────────────────── */}
      <motion.div
        key={`pf-modal-panel-${phone.id || phone.name}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Details for ${phone.name}`}
        initial={isMobile
          ? { y: "100%", opacity: 1 }
          : { scale: 0.94, opacity: 0, y: "-50%", x: "-50%" }
        }
        animate={isMobile
          ? { y: 0, opacity: 1 }
          : { scale: 1, opacity: 1, y: "-50%", x: "-50%" }
        }
        exit={isMobile
          ? { y: "100%", opacity: 1 }
          : { scale: 0.94, opacity: 0, y: "-50%", x: "-50%" }
        }
        transition={
          isMobile
            ? { type: "spring", stiffness: 360, damping: 32 }
            : { type: "spring", stiffness: 300, damping: 28 }
        }
        onClick={e => e.stopPropagation()}
        style={isMobile ? {
          position: "fixed",
          bottom: 0, left: 0, right: 0,
          zIndex: 1001,
          background: "#FFFFFF",
          borderRadius: "20px 20px 0 0",
          maxHeight: "92dvh",
          overflowY: "auto",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.2)",
        } : {
          position: "fixed",
          top: "50%", left: "50%",
          zIndex: 1001,
          background: "#FFFFFF",
          borderRadius: "20px",
          width: "min(92vw, 900px)",
          maxHeight: "90dvh",
          overflowY: "auto",
          boxShadow: "0 32px 80px rgba(0,0,0,0.18), 0 8px 32px rgba(0,0,0,0.1)",
        }}
      >
        {/* Navigation counter + close */}
        <div style={{
          position: "absolute", top: "16px", right: "16px", zIndex: 10,
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          {/* X of Y counter */}
          {total > 1 && (
            <span style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.75rem", fontWeight: 600,
              color: "#71717A", background: "#F2F0ED",
              border: "1px solid rgba(0,0,0,0.08)",
              padding: "4px 10px", borderRadius: "999px",
            }}>
              {current} / {total}
            </span>
          )}
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "#F2F0ED", border: "1px solid rgba(0,0,0,0.08)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#52525B",
              transition: "background 0.15s ease, color 0.15s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#E8E5E0"; e.currentTarget.style.color = "#111111" }}
            onMouseLeave={e => { e.currentTarget.style.background = "#F2F0ED"; e.currentTarget.style.color = "#52525B" }}
          >
            <XIcon />
          </button>
        </div>

        {/* ── Inner layout ──────────────────────────────────────── */}
        <div className="pf-modal-inner">

          {/* Image panel — contain so full phone is visible */}
          <div style={{
            background: "#F2F0ED",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            minHeight: "320px",
            padding: "24px",
            boxSizing: "border-box",
          }}>
            {!imgError ? (
              <img
                src={phone.image}
                alt={phone.name}
                onError={() => setImgError(true)}
                style={{
                  maxWidth: "100%",
                  maxHeight: "420px",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",   /* ← shows full phone, not cropped */
                  display: "block",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "10px", color: "#A1A1AA", padding: "40px",
              }}>
                <span style={{ fontSize: "3rem" }}>📱</span>
                <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.85rem" }}>
                  {phone.name}
                </span>
              </div>
            )}

            {/* Condition badge overlay */}
            <span
              className={conditionClass(phone.condition)}
              style={{
                position: "absolute", bottom: "16px", left: "16px",
                fontFamily: "Outfit, sans-serif", fontSize: "0.8rem", fontWeight: 700,
                padding: "6px 14px", borderRadius: "999px", border: "0.5px solid",
                backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
              }}
            >
              {phone.condition}
            </span>

            {/* Mobile prev/next inside image panel */}
            {isMobile && (onPrev || onNext) && (
              <div style={{
                position: "absolute", bottom: "16px", right: "16px",
                display: "flex", gap: "6px",
              }}>
                {onPrev && (
                  <button
                    onClick={onPrev}
                    style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer", color: "#111111",
                    }}
                  ><ChevronIcon dir="left" /></button>
                )}
                {onNext && (
                  <button
                    onClick={onNext}
                    style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer", color: "#111111",
                    }}
                  ><ChevronIcon dir="right" /></button>
                )}
              </div>
            )}
          </div>

          {/* Details panel */}
          <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "22px", overflowY: "auto" }}>

            {/* Brand + Name + Price */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.1em", color: "#EA580C",
              }}>
                {phone.brand} · {phone.type || "Phone"}
              </span>
              <h2 style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 900,
                color: "#111111", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0,
              }}>
                {phone.name}
              </h2>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", paddingTop: "4px" }}>
                <span style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900,
                  color: "#EA580C", lineHeight: 1,
                }}>
                  {phone.price}
                </span>
                {!phone.available && (
                  <span style={{
                    fontFamily: "Outfit, sans-serif", fontSize: "0.78rem", fontWeight: 700,
                    background: "#FEF2F2", border: "0.5px solid #FECACA", color: "#B91C1C",
                    padding: "4px 12px", borderRadius: "999px",
                  }}>
                    Sold Out
                  </span>
                )}
                {phone.emi && (
                  <span style={{
                    fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", fontWeight: 700,
                    background: "#F0FDF4", border: "0.5px solid #BBF7D0", color: "#15803D",
                    padding: "4px 12px", borderRadius: "999px",
                  }}>
                    EMI Available
                  </span>
                )}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

            {/* Specs grid */}
            {specsToShow.length > 0 && (
              <div>
                <p style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.1em", color: "#A1A1AA",
                  marginBottom: "12px",
                }}>
                  Specifications
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {specsToShow.map(s => (
                    <div
                      key={s.key}
                      style={{
                        background: "#F9F7F4", border: "1px solid rgba(0,0,0,0.07)",
                        borderRadius: "10px", padding: "12px 14px",
                        display: "flex", flexDirection: "column", gap: "3px",
                      }}
                    >
                      <span style={{
                        fontFamily: "Outfit, sans-serif", fontSize: "0.68rem", fontWeight: 600,
                        textTransform: "uppercase", letterSpacing: "0.07em", color: "#A1A1AA",
                      }}>
                        {s.emoji} {s.label}
                      </span>
                      <span style={{
                        fontFamily: "Outfit, sans-serif", fontSize: "0.88rem", fontWeight: 600,
                        color: "#111111", lineHeight: 1.3,
                      }}>
                        {phone[s.key]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What's included */}
            {phone.includes && phone.includes.length > 0 && (
              <div>
                <p style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.1em", color: "#A1A1AA",
                  marginBottom: "10px",
                }}>
                  What's Included
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {phone.includes.map(item => (
                    <span
                      key={item}
                      style={{
                        fontFamily: "Outfit, sans-serif", fontSize: "0.8rem", fontWeight: 500,
                        background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.09)",
                        color: "#52525B", padding: "5px 14px", borderRadius: "999px",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                      }}
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Warranty badge */}
            {phone.warranty && (
              <div style={{
                display: "flex", alignItems: "center", gap: "10px",
                background: "#F0FDF4", border: "1px solid #BBF7D0",
                borderRadius: "10px", padding: "12px 16px",
              }}>
                <span style={{ color: "#15803D" }}><ShieldIcon /></span>
                <span style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.88rem", fontWeight: 600,
                  color: "#15803D",
                }}>
                  {phone.warranty} Warranty Included — backed by Phone Factory
                </span>
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href={phone.available ? waLink : undefined}
                target="_blank"
                rel="noreferrer"
                onClick={!phone.available ? e => e.preventDefault() : undefined}
                style={{
                  flex: "1 1 160px", display: "inline-flex", alignItems: "center",
                  justifyContent: "center", gap: "8px",
                  background: phone.available ? "#EA580C" : "#F2F0ED",
                  color: phone.available ? "#FFFFFF" : "#A1A1AA",
                  fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.95rem",
                  padding: "15px 20px", borderRadius: "10px", textDecoration: "none",
                  transition: "background 0.15s ease",
                  cursor: phone.available ? "pointer" : "not-allowed",
                  minHeight: "52px",
                }}
                onMouseEnter={e => { if (phone.available) e.currentTarget.style.background = "#C2410C" }}
                onMouseLeave={e => { if (phone.available) e.currentTarget.style.background = "#EA580C" }}
              >
                <WAIcon /> {phone.available ? "Enquire on WhatsApp" : "Currently Unavailable"}
              </a>
              <a
                href={callLink}
                style={{
                  flex: "1 1 140px", display: "inline-flex", alignItems: "center",
                  justifyContent: "center", gap: "8px",
                  border: "1.5px solid rgba(0,0,0,0.14)", color: "#111111",
                  background: "#FFFFFF",
                  fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.95rem",
                  padding: "15px 20px", borderRadius: "10px", textDecoration: "none",
                  transition: "background 0.15s ease, border-color 0.15s ease",
                  minHeight: "52px",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#F9F7F4"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.22)" }}
                onMouseLeave={e => { e.currentTarget.style.background = "#FFFFFF"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.14)" }}
              >
                <PhoneIcon /> Call Store
              </a>
            </div>

          </div>
        </div>

        {/* Responsive inner layout */}
        <style>{`
          .pf-modal-inner {
            display: grid;
            grid-template-columns: 360px 1fr;
          }
          .pf-modal-inner > div:first-child {
            min-height: 480px;
          }
          @media (max-width: 640px) {
            .pf-modal-inner {
              grid-template-columns: 1fr !important;
            }
            .pf-modal-inner > div:first-child {
              min-height: 240px !important;
              padding: 16px !important;
            }
          }
          @media (max-width: 640px) {
            .pf-modal-inner > div:last-child {
              padding: 24px 20px 32px !important;
            }
          }
        `}</style>
      </motion.div>
    </>
  )
}
