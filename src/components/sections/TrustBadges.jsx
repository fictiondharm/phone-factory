import { motion } from "framer-motion"

const services = [
  {
    icon: <BuyIcon />,
    title: "Buy Certified Pre-Owned",
    desc: "Smartphones, laptops & accessories — all tested, graded, and warranty backed.",
    color: "#EA580C",
  },
  {
    icon: <SellIcon />,
    title: "Sell Your Old Device",
    desc: "Get the highest buy-back value for your old phone or laptop. Instant cash or bank transfer.",
    color: "#16A34A",
  },
  {
    icon: <ExchangeIcon />,
    title: "Instant Exchange",
    desc: "Upgrade without the wait. Exchange your current device and walk out with a new one.",
    color: "#2563EB",
  },
  {
    icon: <RepairIcon />,
    title: "Quick Repairs",
    desc: "Screen replacement, battery, charging port & more — fast repairs on the spot at all branches.",
    color: "#9333EA",
  },
]

const stats = [
  { value: "10k+", label: "Happy Customers" },
  { value: "3",    label: "Bengaluru Stores"  },
  { value: "100%", label: "Certified & Tested" },
  { value: "6 mo", label: "Warranty Included" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

export default function TrustBadges() {
  return (
    <section
      id="services"
      style={{
        background: "#F9F7F4",
        borderTop: "1px solid rgba(0,0,0,0.07)",
        padding: "96px 0",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <span style={{
            display: "inline-block", fontFamily: "Outfit, sans-serif",
            fontSize: "0.73rem", letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#EA580C", marginBottom: "14px", fontWeight: 700,
          }}>
            What We Do
          </span>
          <h2 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900,
            color: "#111111", margin: "0 auto", letterSpacing: "-0.03em",
            lineHeight: 1.1, maxWidth: "18ch",
          }}>
            Everything Phones & Laptops —{" "}
            <span style={{ color: "#EA580C" }}>Under One Roof</span>
          </h2>
        </motion.div>

        {/* Service cards */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "72px" }}
          className="pf-services-grid"
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "16px",
                padding: "28px 24px",
                display: "flex", flexDirection: "column", gap: "14px",
                position: "relative", overflow: "hidden",
                transition: "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
              whileHover={{
                borderColor: `${s.color}35`,
                y: -4,
                boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
              }}
            >
              {/* Corner glow */}
              <div style={{
                position: "absolute", top: 0, right: 0,
                width: "80px", height: "80px",
                background: `radial-gradient(circle at top right, ${s.color}12, transparent 70%)`,
                pointerEvents: "none",
              }} />

              <div style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: `${s.color}12`,
                border: `1px solid ${s.color}25`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: s.color,
              }}>
                {s.icon}
              </div>
              <h3 style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontWeight: 800, fontSize: "1.05rem",
                color: "#111111", margin: 0, letterSpacing: "-0.01em",
              }}>
                {s.title}
              </h3>
              <p style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.85rem",
                color: "#71717A", lineHeight: 1.65, margin: 0,
              }}>
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            background: "#FFFFFF",
            border: "1px solid rgba(0,0,0,0.07)",
            borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
          className="pf-stats-grid"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "32px 24px", textAlign: "center",
                borderRight: i < stats.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none",
              }}
              className="pf-stat-item"
            >
              <div style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontWeight: 900, fontSize: "clamp(1.6rem, 2.5vw, 2rem)",
                color: "#111111", lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.82rem",
                color: "#A1A1AA", marginTop: "6px",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 1024px) { .pf-services-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 560px)  { .pf-services-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 900px)  { .pf-stats-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 480px)  { .pf-stats-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 900px)  { .pf-stat-item { border-right: none !important; border-bottom: 1px solid rgba(0,0,0,0.06) !important; } }
        @media (max-width: 600px)  { #services > div { padding: 0 20px !important; } }
      `}</style>
    </section>
  )
}

function BuyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
    </svg>
  )
}
function SellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  )
}
function ExchangeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/>
    </svg>
  )
}
function RepairIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}
