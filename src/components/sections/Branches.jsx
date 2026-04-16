import { motion } from "framer-motion"
import { makeWALink } from "../../lib/config"

const branches = [
  {
    name: "HSR Layout",
    fullName: "Phone Factory HSR Layout",
    address: "1161/1, VAS Towers, 24th Cross, 24th Main Rd, 2nd Sector, HSR Layout, Bengaluru – 560102",
    hours: "Open Daily · 9:30 AM – 10:00 PM",
    mapLink: "https://maps.google.com/?q=1161/1+VAS+Towers+24th+Cross+HSR+Layout+Bengaluru",
    mapEmbed: "https://maps.google.com/maps?q=1161+VAS+Towers+24th+Cross+HSR+Layout+Bengaluru+560102&output=embed&z=16",
    badge: "Main Store",
    color: "#EA580C",
  },
  {
    name: "Dommasandra",
    fullName: "Phone Factory Dommasandra",
    address: "Shop No. 2, 1st Floor, Sri Ranga Complex, No. 80/6, Circle, Dommasandra, Bengaluru – 562125",
    hours: "Open Daily · 9:30 AM – 10:00 PM",
    mapLink: "https://maps.google.com/?q=Sri+Ranga+Complex+Dommasandra+Bengaluru",
    mapEmbed: "https://maps.google.com/maps?q=Sri+Ranga+Complex+Dommasandra+Bengaluru+562125&output=embed&z=16",
    badge: null,
    color: "#7C3AED",
  },
  {
    name: "Bellandur",
    fullName: "Phone Factory Bellandur",
    address: "Ground Floor, Sai Saburi Complex, Shop No. G/5, Outer Ring Rd, next to Udupi Aadhitya Hotel, Bellandur, Bengaluru – 560103",
    hours: "Open Daily · 9:30 AM – 10:00 PM",
    mapLink: "https://maps.google.com/?q=Sai+Saburi+Complex+Outer+Ring+Road+Bellandur+Bengaluru",
    mapEmbed: "https://maps.google.com/maps?q=Sai+Saburi+Complex+Outer+Ring+Road+Bellandur+Bengaluru+560103&output=embed&z=16",
    badge: null,
    color: "#0891B2",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Branches() {
  return (
    <section id="branches" style={{ background: "#FFFFFF", padding: "96px 0", position: "relative", overflow: "hidden" }}>

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "56px" }}
        >
          <span style={{
            display: "inline-block", fontFamily: "Outfit, sans-serif",
            fontSize: "0.73rem", letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#EA580C", marginBottom: "14px", fontWeight: 700,
          }}>
            Visit Us
          </span>
          <h2 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900,
            color: "#111111", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1,
          }}>
            3 Stores Across{" "}
            <span style={{ color: "#EA580C" }}>Bengaluru</span>
          </h2>
          <p style={{
            fontFamily: "Outfit, sans-serif", fontSize: "1rem",
            color: "#71717A", marginTop: "14px", maxWidth: "52ch", lineHeight: 1.6,
          }}>
            Walk in to buy, sell, exchange or repair — no appointment needed. Open every day till 10 PM.
          </p>
        </motion.div>

        {/* Branch Info Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="pf-branches-grid">
          {branches.map((b, i) => (
            <motion.div
              key={b.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              style={{
                background: "#F9F7F4",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "20px",
                padding: "32px",
                display: "flex", flexDirection: "column", gap: "22px",
                position: "relative", overflow: "hidden",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
              whileHover={{
                y: -4,
                boxShadow: "0 12px 40px rgba(0,0,0,0.10)",
              }}
            >
              {/* Top accent bar */}
              <div style={{
                position: "absolute", top: 0, left: "32px", right: "32px",
                height: "2px",
                background: `linear-gradient(90deg, ${b.color}, transparent)`,
              }} />

              {/* Store name */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px",
                    background: `${b.color}12`,
                    border: `1px solid ${b.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <LocationIcon color={b.color} />
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: "'Cabinet Grotesk', sans-serif",
                      fontWeight: 800, fontSize: "1.2rem",
                      color: "#111111", margin: 0, letterSpacing: "-0.01em",
                    }}>
                      {b.name}
                    </h3>
                    <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", color: "#A1A1AA" }}>
                      {b.fullName}
                    </span>
                  </div>
                </div>
                {b.badge && (
                  <span style={{
                    fontFamily: "Outfit, sans-serif", fontSize: "0.65rem", fontWeight: 700,
                    color: "#EA580C", background: "#FFF7ED",
                    border: "0.5px solid #FED7AA",
                    padding: "3px 10px", borderRadius: "999px", whiteSpace: "nowrap", flexShrink: 0,
                  }}>
                    {b.badge}
                  </span>
                )}
              </div>

              {/* Info rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <InfoRow icon={<MapPinIcon />} text={b.address} />
                <InfoRow icon={<ClockIcon />}  text={b.hours} highlight />
              </div>

              {/* Service chips */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {["Buy", "Sell", "Exchange", "Repair", "Accessories"].map(s => (
                  <span key={s} style={{
                    fontFamily: "Outfit, sans-serif", fontSize: "0.7rem", fontWeight: 600,
                    color: "#52525B", background: "#F2F0ED",
                    border: "1px solid rgba(0,0,0,0.06)",
                    padding: "4px 10px", borderRadius: "6px",
                  }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a
                  href={b.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 1, display: "inline-flex", alignItems: "center",
                    justifyContent: "center", gap: "6px",
                    border: "1px solid rgba(0,0,0,0.12)", color: "#52525B",
                    background: "#FFFFFF",
                    fontFamily: "Outfit, sans-serif", fontWeight: 500, fontSize: "0.82rem",
                    padding: "11px 16px", borderRadius: "8px", textDecoration: "none",
                    transition: "border-color 0.15s ease, color 0.15s ease, background 0.15s ease",
                    minWidth: "110px",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.25)"; e.currentTarget.style.color = "#111111" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)"; e.currentTarget.style.color = "#52525B" }}
                >
                  <MapPinIcon size={13} /> Directions
                </a>
                <a
                  href={makeWALink(`Hi Phone Factory! I want to visit the ${b.name} branch. Is it open now?`)}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 1, display: "inline-flex", alignItems: "center",
                    justifyContent: "center", gap: "6px",
                    background: "#EA580C", color: "#FFFFFF",
                    fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.82rem",
                    padding: "11px 16px", borderRadius: "8px", textDecoration: "none",
                    transition: "background 0.15s ease", minWidth: "110px",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#C2410C" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#EA580C" }}
                >
                  <WAIcon /> WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Open daily banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            marginTop: "40px", marginBottom: "56px",
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: "12px",
            padding: "18px 32px", flexWrap: "wrap",
            background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "14px",
          }}
        >
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: "#22C55E",
            animation: "pf-pulse 2.2s ease-in-out infinite", flexShrink: 0,
          }} />
          <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.9rem", color: "#15803D", fontWeight: 500 }}>
            All 3 stores open daily 9:30 AM – 10:00 PM · No appointment needed · Quick repairs on the spot
          </span>
        </motion.div>

        {/* ── Google Maps embeds ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{ marginBottom: "24px" }}>
            <span style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.73rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#EA580C", fontWeight: 700,
            }}>
              Find Us
            </span>
            <h3 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", fontWeight: 900,
              color: "#111111", margin: "8px 0 0", letterSpacing: "-0.02em",
            }}>
              Our Locations on Map
            </h3>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="pf-maps-grid">
            {branches.map((b) => (
              <div key={b.name + "-map"} style={{ borderRadius: "16px", overflow: "hidden", position: "relative" }}>
                {/* Map label */}
                <div style={{
                  position: "absolute", top: "12px", left: "12px", zIndex: 2,
                  background: "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "8px", padding: "6px 12px",
                  display: "flex", alignItems: "center", gap: "6px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  pointerEvents: "none",
                }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: b.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#111111" }}>
                    {b.name}
                  </span>
                </div>
                <iframe
                  title={`Map — Phone Factory ${b.name}`}
                  src={b.mapEmbed}
                  width="100%"
                  height="280"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .pf-branches-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 680px)  { .pf-branches-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 600px)  { #branches > div { padding: 0 20px !important; } }
        @media (max-width: 1100px) { .pf-maps-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 1100px) { .pf-maps-grid > div iframe { height: 240px !important; } }
      `}</style>
    </section>
  )
}

function InfoRow({ icon, text, highlight }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
      <span style={{ color: "#EA580C", flexShrink: 0, marginTop: "2px" }}>{icon}</span>
      <span style={{
        fontFamily: "Outfit, sans-serif", fontSize: "0.84rem",
        color: highlight ? "#15803D" : "#71717A", lineHeight: 1.6,
        fontWeight: highlight ? 500 : 400,
      }}>{text}</span>
    </div>
  )
}
function LocationIcon({ color = "#EA580C" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function MapPinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}
function WAIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
