import { motion } from "framer-motion"
import { useState } from "react"
import { IG_URL, IG_HANDLE } from "../../lib/config"

const POSTS = [
  { id: 1, seed: "pf-ig-1", likes: 312, caption: "Fresh stock in 🔥 iPhone 14 Pro just arrived!" },
  { id: 2, seed: "pf-ig-2", likes: 198, caption: "Quality check in progress ✅ Every phone tested" },
  { id: 3, seed: "pf-ig-3", likes: 445, caption: "Samsung S23 Ultra — priced to move 🙌" },
  { id: 4, seed: "pf-ig-4", likes: 267, caption: "Visit us at Koramangala branch 📍" },
  { id: 5, seed: "pf-ig-5", likes: 389, caption: "Happy customer with their new OnePlus 11 💚" },
  { id: 6, seed: "pf-ig-6", likes: 521, caption: "Weekend deals are LIVE — DM us now!" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Instagram() {
  return (
    <section id="instagram" style={{ background: "#FFFFFF", padding: "96px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginBottom: "56px", display: "flex",
            alignItems: "flex-end", justifyContent: "space-between",
            flexWrap: "wrap", gap: "24px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{
                width: "28px", height: "28px", borderRadius: "8px",
                background: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <IGIcon />
              </div>
              <span style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.73rem",
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: "#EA580C", fontWeight: 700,
              }}>
                {IG_HANDLE}
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900,
              color: "#111111", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1,
            }}>
              Follow Us on{" "}
              <span style={{ color: "#EA580C" }}>Instagram</span>
            </h2>
            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "1rem",
              color: "#71717A", marginTop: "14px", maxWidth: "44ch", lineHeight: 1.6,
            }}>
              New arrivals, deals, and happy customers — all on our feed.
            </p>
          </div>

          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "linear-gradient(135deg, #f09433, #dc2743, #bc1888)",
              color: "#fff", fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.9rem",
              padding: "12px 28px", borderRadius: "8px", textDecoration: "none",
              transition: "opacity 0.15s ease, transform 0.12s ease", flexShrink: 0,
              boxShadow: "0 4px 14px rgba(220,39,67,0.25)",
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "scale(1.02)" }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1";    e.currentTarget.style.transform = "scale(1)" }}
          >
            <IGIcon />
            Follow {IG_HANDLE}
          </a>
        </motion.div>

        {/* Grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "12px" }}
          className="pf-ig-grid"
        >
          {POSTS.map((post, i) => (
            <IGPost key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) { .pf-ig-grid { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 600px)  { .pf-ig-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 600px)  { #instagram > div { padding: 0 20px !important; } }
      `}</style>
    </section>
  )
}

function IGPost({ post, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={IG_URL}
      target="_blank"
      rel="noreferrer"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block", position: "relative", aspectRatio: "1",
        borderRadius: "12px", overflow: "hidden",
        textDecoration: "none", cursor: "pointer",
        border: "1px solid rgba(0,0,0,0.07)",
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.12)"
          : "0 1px 4px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.25s ease",
      }}
    >
      <img
        src={`https://picsum.photos/seed/${post.seed}/400/400`}
        alt={post.caption}
        style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.4s ease",
          transform: hovered ? "scale(1.07)" : "scale(1)",
        }}
        loading="lazy"
      />

      {/* Hover overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "rgba(0,0,0,0.52)",
        backdropFilter: "blur(2px)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: "8px",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.25s ease",
        padding: "12px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <HeartIcon />
          <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#fff" }}>
            {post.likes}
          </span>
        </div>
        <p style={{
          fontFamily: "Outfit, sans-serif", fontSize: "0.72rem",
          color: "rgba(255,255,255,0.88)", textAlign: "center",
          lineHeight: 1.45, margin: 0,
        }}>
          {post.caption}
        </p>
      </div>
    </motion.a>
  )
}

function IGIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>
  )
}
