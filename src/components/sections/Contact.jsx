import { motion } from "framer-motion"
import { useState } from "react"
import { WA_NUMBER, PHONE_DISPLAY, EMAIL, IG_HANDLE, IG_URL } from "../../lib/config"

const TOPICS = [
  "Buy a phone",
  "Sell my phone",
  "Warranty / Repair",
  "Price enquiry",
  "Other",
]

export default function Contact() {
  const [name,    setName]    = useState("")
  const [message, setMessage] = useState("")
  const [topic,   setTopic]   = useState(TOPICS[0])

  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Hi Phone Factory! My name is ${name || "—"}.\nTopic: ${topic}\n\n${message}`
  )}`

  return (
    <section id="contact" style={{ background: "#F9F7F4", padding: "96px 0", position: "relative", overflow: "hidden" }}>

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="pf-contact-grid">

          {/* LEFT — Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{
              display: "inline-block", fontFamily: "Outfit, sans-serif",
              fontSize: "0.73rem", letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#EA580C", marginBottom: "14px", fontWeight: 700,
            }}>
              Get in Touch
            </span>
            <h2 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 900,
              color: "#111111", margin: "0 0 20px", letterSpacing: "-0.03em", lineHeight: 1.1,
            }}>
              We're here to{" "}
              <span style={{ color: "#EA580C" }}>help you</span>
              <br />find the right phone.
            </h2>
            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "1rem",
              color: "#71717A", lineHeight: 1.7, maxWidth: "44ch", marginBottom: "40px",
            }}>
              Whether you want to buy, sell, or just ask about a phone — drop us a WhatsApp or come visit any of our 3 branches.
            </p>

            {/* Contact items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <ContactItem
                icon={<WAIconBig />}
                label="WhatsApp"
                value={PHONE_DISPLAY}
                href={`https://wa.me/${WA_NUMBER}`}
                color="#25D366"
              />
              <ContactItem
                icon={<MailIcon />}
                label="Email"
                value={EMAIL}
                href={`mailto:${EMAIL}`}
                color="#EA580C"
              />
              <ContactItem
                icon={<IGIconBig />}
                label="Instagram"
                value={IG_HANDLE}
                href={IG_URL}
                color="#E1306C"
              />
            </div>

            {/* Hours */}
            <div style={{
              marginTop: "32px", padding: "20px 24px",
              background: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: "12px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <ClockIcon />
                <span style={{
                  fontFamily: "Outfit, sans-serif", fontWeight: 600,
                  fontSize: "0.9rem", color: "#111111",
                }}>
                  Store Hours
                </span>
              </div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.85rem", color: "#71717A", lineHeight: 1.7 }}>
                Monday – Sunday &nbsp;&nbsp;9:30 AM – 10:00 PM (All Days)
              </div>
            </div>
          </motion.div>

          {/* RIGHT — WA Message builder */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "40px",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            }}
          >
            {/* Top accent */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0,
              height: "2px",
              background: "linear-gradient(90deg, #EA580C, transparent)",
            }} />

            <h3 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800, fontSize: "1.3rem",
              color: "#111111", margin: "0 0 6px", letterSpacing: "-0.02em",
            }}>
              Send us a WhatsApp
            </h3>
            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.85rem",
              color: "#A1A1AA", marginBottom: "28px",
            }}>
              Fill in the details below — we'll open WhatsApp for you.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {/* Name */}
              <div>
                <label style={labelStyle}>Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={inputStyle}
                  onFocus={e  => { e.currentTarget.style.borderColor = "#EA580C"; e.currentTarget.style.outline = "none" }}
                  onBlur={e   => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)" }}
                />
              </div>

              {/* Topic */}
              <div>
                <label style={labelStyle}>What can we help with?</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
                  {TOPICS.map(t => (
                    <button
                      key={t}
                      onClick={() => setTopic(t)}
                      style={{
                        fontFamily: "Outfit, sans-serif", fontSize: "0.8rem", fontWeight: 500,
                        padding: "7px 16px", borderRadius: "999px", cursor: "pointer",
                        border: topic === t ? "1px solid #EA580C" : "1px solid rgba(0,0,0,0.1)",
                        background: topic === t ? "#FFF7ED" : "#FFFFFF",
                        color: topic === t ? "#EA580C" : "#71717A",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle}>Message (optional)</label>
                <textarea
                  placeholder="Tell us more — which phone, your budget, etc."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={4}
                  style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }}
                  onFocus={e  => { e.currentTarget.style.borderColor = "#EA580C"; e.currentTarget.style.outline = "none" }}
                  onBlur={e   => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)" }}
                />
              </div>

              {/* Submit */}
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                  background: "#25D366", color: "#FFFFFF",
                  fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "1rem",
                  padding: "15px", borderRadius: "10px", textDecoration: "none",
                  transition: "background 0.15s ease, transform 0.1s ease",
                  minHeight: "52px",
                  boxShadow: "0 4px 14px rgba(37,211,102,0.3)",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#1EBE59"; e.currentTarget.style.transform = "scale(1.01)" }}
                onMouseLeave={e => { e.currentTarget.style.background = "#25D366"; e.currentTarget.style.transform = "scale(1)" }}
                onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.98)" }}
                onMouseUp={e    => { e.currentTarget.style.transform = "scale(1.01)" }}
              >
                <WAIconBig />
                Open WhatsApp Chat
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pf-contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 600px) {
          #contact > div { padding: 0 20px !important; }
        }
      `}</style>
    </section>
  )
}

function ContactItem({ icon, label, value, href, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "flex", alignItems: "center", gap: "14px",
        textDecoration: "none",
        padding: "14px 16px", borderRadius: "12px",
        border: "1px solid rgba(0,0,0,0.07)",
        background: "#FFFFFF",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.boxShadow = `0 4px 16px rgba(0,0,0,0.08)` }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.07)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)" }}
    >
      <div style={{
        width: "40px", height: "40px", borderRadius: "10px",
        background: `${color}12`, border: `0.5px solid ${color}30`,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        color,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "0.72rem", color: "#A1A1AA", letterSpacing: "0.05em" }}>
          {label}
        </div>
        <div style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.9rem", color: "#111111", marginTop: "2px" }}>
          {value}
        </div>
      </div>
    </a>
  )
}

const labelStyle = {
  display: "block",
  fontFamily: "Outfit, sans-serif", fontSize: "0.8rem", fontWeight: 600,
  color: "#52525B", marginBottom: "8px", letterSpacing: "0.03em",
}

const inputStyle = {
  width: "100%", boxSizing: "border-box",
  background: "#FFFFFF",
  border: "1px solid rgba(0,0,0,0.12)",
  borderRadius: "8px", padding: "12px 14px",
  fontFamily: "Outfit, sans-serif", fontSize: "0.9rem", color: "#111111",
  transition: "border-color 0.2s ease",
}

function WAIconBig() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
function IGIconBig() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}
