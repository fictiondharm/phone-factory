import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import PhoneCard from "../ui/PhoneCard"
import PhoneModal from "../ui/PhoneModal"
import { usePhones } from "../../hooks/usePhones"
import { makeWALink } from "../../lib/config"

// ── Constants ─────────────────────────────────────────────────────────────────
const INITIAL_GRID_COUNT = 6   // 2 rows of 3 cards = default visible

// ── Demo data (fallback when Google Sheets is not connected) ──────────────────
const DEMO_ITEMS = [
  {
    id: "ip14pro", name: "iPhone 14 Pro", brand: "Apple", type: "Phone",
    price: "₹72,999", condition: "Like New",
    image: "https://picsum.photos/seed/ip14pro/600/700",
    available: true, featured: true, emi: true,
    ram: "6 GB", storage: "128 GB", battery: "3200 mAh",
    camera: "48 MP Triple", display: '6.1" Super Retina XDR', color: "Deep Purple",
    warranty: "6 Months", includes: ["Original Box", "Lightning Cable", "Warranty Card"],
  },
  {
    id: "s23", name: "Samsung Galaxy S23", brand: "Samsung", type: "Phone",
    price: "₹44,999", condition: "Excellent",
    image: "https://picsum.photos/seed/s23ultra/400/500",
    available: true, featured: false, emi: false,
    ram: "8 GB", storage: "256 GB", battery: "3900 mAh",
    camera: "50 MP Triple", display: '6.1" Dynamic AMOLED 2X', color: "Phantom Black",
    warranty: "6 Months", includes: ["Box", "USB-C Cable", "Warranty Card"],
  },
  {
    id: "op11", name: "OnePlus 11", brand: "OnePlus", type: "Phone",
    price: "₹32,999", condition: "Good",
    image: "https://picsum.photos/seed/op11/400/500",
    available: true, featured: false, emi: false,
    ram: "8 GB", storage: "128 GB", battery: "5000 mAh",
    camera: "50 MP Triple (Hasselblad)", display: '6.7" AMOLED 120Hz', color: "Titan Black",
    warranty: "6 Months", includes: ["Box", "65W SuperVOOC Charger", "Warranty Card"],
  },
  {
    id: "ip13", name: "iPhone 13", brand: "Apple", type: "Phone",
    price: "₹54,999", condition: "Like New",
    image: "https://picsum.photos/seed/ip13blue/400/500",
    available: true, featured: false, emi: true,
    ram: "4 GB", storage: "128 GB", battery: "3227 mAh",
    camera: "12 MP Dual", display: '6.1" Super Retina XDR', color: "Blue",
    warranty: "6 Months", includes: ["Original Box", "Lightning Cable", "Warranty Card"],
  },
  {
    id: "pixel7pro", name: "Pixel 7 Pro", brand: "Google", type: "Phone",
    price: "₹38,999", condition: "Excellent",
    image: "https://picsum.photos/seed/pixel7p/400/500",
    available: true, featured: false, emi: false,
    ram: "12 GB", storage: "128 GB", battery: "5000 mAh",
    camera: "50 MP Triple (Tensor G2)", display: '6.7" LTPO OLED 120Hz', color: "Obsidian",
    warranty: "6 Months", includes: ["Box", "USB-C Cable", "Warranty Card"],
  },
  {
    id: "s22", name: "Samsung Galaxy S22", brand: "Samsung", type: "Phone",
    price: "₹34,999", condition: "Good",
    image: "https://picsum.photos/seed/s22ultra/400/500",
    available: false, featured: false, emi: false,
    ram: "8 GB", storage: "128 GB", battery: "3700 mAh",
    camera: "50 MP Triple", display: '6.1" Dynamic AMOLED 2X', color: "Phantom White",
    warranty: "6 Months", includes: ["Box", "USB-C Cable", "Warranty Card"],
  },
  {
    id: "mi13pro", name: "Xiaomi 13 Pro", brand: "Xiaomi", type: "Phone",
    price: "₹28,999", condition: "Good",
    image: "https://picsum.photos/seed/mi13pro/400/500",
    available: true, featured: false, emi: false,
    ram: "12 GB", storage: "256 GB", battery: "4820 mAh",
    camera: "50 MP Triple (Leica)", display: '6.73" AMOLED 120Hz', color: "Ceramic Black",
    warranty: "6 Months", includes: ["Box", "120W Charger", "Warranty Card"],
  },
  {
    id: "mbm1", name: "MacBook Air M1", brand: "Apple", type: "Laptop",
    price: "₹62,999", condition: "Like New",
    image: "https://picsum.photos/seed/mbm1/400/500",
    available: true, featured: false, emi: true,
    ram: "8 GB", storage: "256 GB SSD", battery: "Up to 18h",
    camera: "720p FaceTime HD", display: '13.3" Retina IPS', color: "Space Grey",
    warranty: "6 Months", includes: ["Box", "MagSafe Charger", "Warranty Card"],
  },
  {
    id: "dellxps", name: "Dell XPS 15", brand: "Dell", type: "Laptop",
    price: "₹54,999", condition: "Excellent",
    image: "https://picsum.photos/seed/dellxps/400/500",
    available: true, featured: false, emi: false,
    ram: "16 GB", storage: "512 GB SSD", battery: "Up to 13h",
    camera: "720p HD", display: '15.6" 4K OLED Touch', color: "Platinum Silver",
    warranty: "6 Months", includes: ["Box", "130W Charger", "Warranty Card"],
  },
  {
    id: "hpspectre", name: "HP Spectre x360", brand: "HP", type: "Laptop",
    price: "₹41,999", condition: "Good",
    image: "https://picsum.photos/seed/hpspectre/400/500",
    available: true, featured: false, emi: false,
    ram: "16 GB", storage: "512 GB SSD", battery: "Up to 17h",
    camera: "5MP IR", display: '13.5" 2K OLED Touch', color: "Nightfall Black",
    warranty: "6 Months", includes: ["Box", "USB-C Charger", "Warranty Card"],
  },
]

const CATEGORIES = ["All", "Phones", "Laptops"]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

// ── Skeleton Card ─────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)",
      borderRadius: "16px", overflow: "hidden",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}>
      <div className="pf-skeleton" style={{ aspectRatio: "4/3" }} />
      <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <div className="pf-skeleton" style={{ height: "11px", width: "38%" }} />
        <div className="pf-skeleton" style={{ height: "18px", width: "72%" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px" }}>
          <div className="pf-skeleton" style={{ height: "22px", width: "32%" }} />
          <div className="pf-skeleton" style={{ height: "36px", width: "88px", borderRadius: "8px" }} />
        </div>
      </div>
    </div>
  )
}

// ── Featured Skeleton ─────────────────────────────────────────────────────────
function SkeletonFeatured() {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)",
      borderRadius: "20px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "1fr 1.1fr", marginBottom: "32px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
    }} className="pf-featured-skel">
      <div className="pf-skeleton" style={{ minHeight: "340px" }} />
      <div style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="pf-skeleton" style={{ height: "12px", width: "40%" }} />
        <div className="pf-skeleton" style={{ height: "36px", width: "80%" }} />
        <div className="pf-skeleton" style={{ height: "28px", width: "35%" }} />
        <div style={{ display: "flex", gap: "8px" }}>
          {[1,2,3].map(i => <div key={i} className="pf-skeleton" style={{ height: "30px", width: "80px", borderRadius: "999px" }} />)}
        </div>
        <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
          <div className="pf-skeleton" style={{ height: "48px", flex: 1, borderRadius: "10px" }} />
          <div className="pf-skeleton" style={{ height: "48px", flex: 1, borderRadius: "10px" }} />
        </div>
      </div>
      <style>{`@media(max-width:768px){.pf-featured-skel{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

// ── Search Icon ───────────────────────────────────────────────────────────────
function SearchIcon() {
  return (
    <svg
      width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="#A1A1AA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function PhoneGrid() {
  const [category,      setCategory]      = useState("All")
  const [brand,         setBrand]         = useState("All")
  const [searchQuery,   setSearchQuery]   = useState("")
  const [visibleCount,  setVisibleCount]  = useState(INITIAL_GRID_COUNT)
  const [selectedPhone, setSelectedPhone] = useState(null)

  // Live data from Google Sheets with DEMO_ITEMS fallback
  const { phones: livePhones, loading } = usePhones()
  const allItems = (livePhones && livePhones.length > 0) ? livePhones : DEMO_ITEMS

  // ── Dynamic brand map — derived from actual data ──────────────────────────
  const brandMap = useMemo(() => ({
    All:     [],  // No brand filter for "All" — too many mixed brands
    Phones:  [...new Set(allItems.filter(p => p.type === "Phone").map(p => p.brand).filter(Boolean))].sort(),
    Laptops: [...new Set(allItems.filter(p => p.type === "Laptop").map(p => p.brand).filter(Boolean))].sort(),
  }), [allItems])

  // ── Filtering pipeline ────────────────────────────────────────────────────
  const byCategory = category === "All"
    ? allItems
    : allItems.filter(p => p.type === category.slice(0, -1))  // "Phones" → "Phone"

  const byBrand = brand === "All"
    ? byCategory
    : byCategory.filter(p => p.brand === brand)

  const q = searchQuery.trim().toLowerCase()
  const isSearchActive = q !== ""

  const filtered = isSearchActive
    ? byBrand.filter(p =>
        [p.name, p.brand, p.condition, p.type, p.storage, p.ram, p.color, p.camera]
          .some(field => field?.toLowerCase().includes(q))
      )
    : byBrand

  // ── Display logic ─────────────────────────────────────────────────────────
  //
  // ALL categories:  featured hero card at top  +  6 grid cards  +  "Show more"
  // Search active:   flat list, all matching results, no limit
  //
  const featuredPhone = !isSearchActive
    ? filtered.find(p => p.featured)
    : null

  const gridPhones = featuredPhone
    ? filtered.filter(p => !p.featured)
    : filtered

  const visibleGridPhones = isSearchActive
    ? gridPhones
    : gridPhones.slice(0, visibleCount)

  const hasMore = !isSearchActive && gridPhones.length > visibleCount


  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleCategory = (cat) => {
    setCategory(cat)
    setBrand("All")
    setVisibleCount(INITIAL_GRID_COUNT)
    setSearchQuery("")
  }

  const handleBrand = (b) => {
    setBrand(b)
    setVisibleCount(INITIAL_GRID_COUNT)
  }

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setVisibleCount(INITIAL_GRID_COUNT)
  }

  const loadMore = () => setVisibleCount(v => v + INITIAL_GRID_COUNT)

  return (
    <section id="phones" style={{ background: "var(--bg-base)", padding: "96px 0", position: "relative" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 48px" }}>

        {/* ── Header ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "36px" }}
        >
          <span style={{
            display: "inline-block", fontFamily: "Outfit, sans-serif",
            fontSize: "0.73rem", letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#EA580C", marginBottom: "14px", fontWeight: 700,
          }}>
            Available Now
          </span>
          <h2 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900,
            color: "#111111", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1,
          }}>
            Certified Pre-Owned{" "}
            <span style={{ color: "#EA580C" }}>Phones & Laptops</span>
          </h2>
          <p style={{
            fontFamily: "Outfit, sans-serif", fontSize: "1rem",
            color: "#71717A", marginTop: "14px", maxWidth: "52ch", lineHeight: 1.6,
          }}>
            Every device quality-checked, graded honestly, and warranty backed.
            What you see is what you get. <span style={{ color: "#111", fontWeight: 600 }}>EMI available on all devices.</span>
          </p>
        </motion.div>

        {/* ── Search Bar ───────────────────────────────────────────────── */}
        <div style={{ position: "relative", marginBottom: "24px" }}>
          <SearchIcon />
          <input
            id="phone-search"
            type="search"
            placeholder="Search by model, brand, storage, color…"
            value={searchQuery}
            onChange={handleSearch}
            autoComplete="off"
            style={{
              width: "100%", boxSizing: "border-box",
              padding: "13px 44px 13px 46px",
              fontFamily: "Outfit, sans-serif", fontSize: "0.92rem",
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: "10px",
              background: "#FFFFFF", color: "#111111",
              outline: "none",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = "#EA580C"
              e.currentTarget.style.boxShadow   = "0 0 0 3px rgba(234,88,12,0.1)"
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)"
              e.currentTarget.style.boxShadow   = "0 1px 3px rgba(0,0,0,0.06)"
            }}
          />
          {/* Clear button */}
          {isSearchActive && (
            <button
              onClick={clearSearch}
              aria-label="Clear search"
              style={{
                position: "absolute", right: "12px", top: "50%",
                transform: "translateY(-50%)",
                background: "#F2F0ED", border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: "50%", width: "24px", height: "24px",
                cursor: "pointer", display: "flex", alignItems: "center",
                justifyContent: "center", color: "#71717A", fontSize: "0.75rem",
                fontWeight: 700, lineHeight: 1, flexShrink: 0,
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Search results count ──────────────────────────────────────── */}
        <AnimatePresence>
          {isSearchActive && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              style={{ marginBottom: "20px" }}
            >
              <span style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.82rem",
                color: filtered.length > 0 ? "#71717A" : "#B91C1C",
              }}>
                {filtered.length > 0
                  ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${searchQuery}"`
                  : `No results for "${searchQuery}" — try a different search`}
              </span>
              {" "}
              <button
                onClick={clearSearch}
                style={{
                  fontFamily: "Outfit, sans-serif", fontSize: "0.82rem",
                  color: "#EA580C", fontWeight: 600, background: "none",
                  border: "none", cursor: "pointer", padding: 0,
                  textDecoration: "underline",
                }}
              >
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Category tabs ─────────────────────────────────────────────── */}
        <div style={{
          display: "flex", gap: "4px",
          background: "#FFFFFF",
          border: "1px solid rgba(0,0,0,0.08)",
          borderRadius: "10px", padding: "4px",
          marginBottom: "20px", width: "fit-content",
          boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              style={{
                fontFamily: "Outfit, sans-serif", fontSize: "0.88rem", fontWeight: 600,
                padding: "9px 22px", borderRadius: "7px", cursor: "pointer", border: "none",
                background: category === cat ? "#EA580C" : "transparent",
                color: category === cat ? "#FFFFFF" : "#71717A",
                transition: "all 0.2s ease",
              }}
            >
              {cat === "All" ? "🗂 All" : cat === "Phones" ? "📱 Phones" : "💻 Laptops"}
            </button>
          ))}
        </div>

        {/* ── Brand filters (dynamic from data) ────────────────────────── */}
        {!isSearchActive && brandMap[category].length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "36px" }}>
            <BrandBtn label="All Brands" active={brand === "All"} onClick={() => handleBrand("All")} />
            {brandMap[category].map(b => (
              <BrandBtn key={b} label={b} active={brand === b} onClick={() => handleBrand(b)} />
            ))}
          </div>
        )}

        {/* ── Featured card (above grid, hidden during search) ──────────── */}
        {loading
          ? <SkeletonFeatured />
          : !isSearchActive && featuredPhone && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: "32px" }}
            >
              <PhoneCard
                phone={featuredPhone}
                featured={true}
                waLink={makeWALink(`Hi Phone Factory! I'm interested in the ${featuredPhone.name}. Is it available?`)}
                onOpenModal={setSelectedPhone}
              />
            </motion.div>
          )
        }

        {/* ── Grid ─────────────────────────────────────────────────────── */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}
          className="pf-phone-grid"
        >
          <AnimatePresence mode="popLayout">
            {loading
              ? Array.from({ length: INITIAL_GRID_COUNT }).map((_, i) => (
                  <motion.div
                    key={`skel-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <SkeletonCard />
                  </motion.div>
                ))
              : visibleGridPhones.map((item, i) => (
                  <motion.div
                    key={item.id || item.name}
                    layout
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.42, delay: Math.min(i, 5) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <PhoneCard
                      phone={item}
                      waLink={makeWALink(`Hi Phone Factory! I'm interested in the ${item.name}. Is it available?`)}
                      onOpenModal={setSelectedPhone}
                    />
                  </motion.div>
                ))
            }
          </AnimatePresence>
        </div>

        {/* ── Empty state ───────────────────────────────────────────────── */}
        {!loading && filtered.length === 0 && (
          <div style={{
            textAlign: "center", padding: "64px 0",
            fontFamily: "Outfit, sans-serif", color: "#A1A1AA",
          }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🔍</div>
            <p style={{ fontSize: "1rem", marginBottom: "16px", color: "#71717A" }}>
              {isSearchActive
                ? `No phones or laptops match "${searchQuery}"`
                : "No items in this filter right now."}
            </p>
            {isSearchActive ? (
              <button
                onClick={clearSearch}
                style={{
                  fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.88rem",
                  color: "#EA580C", background: "#FFF7ED",
                  border: "1px solid rgba(234,88,12,0.3)",
                  padding: "10px 24px", borderRadius: "8px", cursor: "pointer",
                }}
              >
                Clear search
              </button>
            ) : (
              <p style={{ fontSize: "0.88rem" }}>Ask us on WhatsApp — we source devices on request!</p>
            )}
          </div>
        )}

        {/* ── Load More ─────────────────────────────────────────────────── */}
        {!loading && hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", marginTop: "40px" }}
          >
            <button
              onClick={loadMore}
              style={{
                fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "0.92rem",
                color: "#EA580C",
                background: "#FFFFFF",
                border: "1.5px solid rgba(234,88,12,0.4)",
                padding: "13px 36px", borderRadius: "10px", cursor: "pointer",
                transition: "background 0.15s ease, border-color 0.15s ease, transform 0.12s ease",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#FFF7ED"; e.currentTarget.style.borderColor = "#EA580C" }}
              onMouseLeave={e => { e.currentTarget.style.background = "#FFFFFF"; e.currentTarget.style.borderColor = "rgba(234,88,12,0.4)" }}
              onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.97)" }}
              onMouseUp={e    => { e.currentTarget.style.transform = "scale(1)" }}
            >
              Show more — {gridPhones.length - visibleCount} remaining
            </button>
            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.78rem",
              color: "#A1A1AA", marginTop: "10px",
            }}>
              Showing {visibleGridPhones.length} of {gridPhones.length} devices
            </p>
          </motion.div>
        )}

        {/* ── Bottom CTA ───────────────────────────────────────────────── */}
        {!loading && !isSearchActive && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ textAlign: "center", marginTop: "56px" }}
          >
            <p style={{
              fontFamily: "Outfit, sans-serif", fontSize: "0.9rem",
              color: "#A1A1AA", marginBottom: "16px",
            }}>
              Don't see what you're looking for? We source devices on request.
            </p>
            <a
              href={makeWALink("Hi! I'm looking for a specific phone/laptop — can you help source it?")}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                border: "1.5px solid rgba(234,88,12,0.4)", color: "#EA580C",
                background: "transparent",
                fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "0.9rem",
                padding: "12px 28px", borderRadius: "8px", textDecoration: "none",
                transition: "background 0.15s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#FFF7ED" }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent" }}
            >
              Request a Device on WhatsApp →
            </a>
          </motion.div>
        )}
      </div>

      {/* ── Modal ─────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedPhone && (() => {
          // Build a flat navigable list: featured first, then grid cards
          const navList = [
            ...(featuredPhone ? [featuredPhone] : []),
            ...visibleGridPhones,
          ]
          const idx = navList.findIndex(p => (p.id || p.name) === (selectedPhone.id || selectedPhone.name))
          return (
            <PhoneModal
              key="phone-modal"
              phone={selectedPhone}
              onClose={() => setSelectedPhone(null)}
              onPrev={idx > 0 ? () => setSelectedPhone(navList[idx - 1]) : null}
              onNext={idx < navList.length - 1 ? () => setSelectedPhone(navList[idx + 1]) : null}
              current={idx + 1}
              total={navList.length}
            />
          )
        })()}
      </AnimatePresence>

      {/* ── Responsive styles ─────────────────────────────────────────────── */}
      <style>{`
        @media (max-width: 1024px) { .pf-phone-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 600px)  { .pf-phone-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 600px)  { #phones > div { padding: 0 20px !important; } }
        #phone-search::-webkit-search-cancel-button { display: none; }
      `}</style>
    </section>
  )
}

// ── Brand button ──────────────────────────────────────────────────────────────
function BrandBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "Outfit, sans-serif", fontSize: "0.83rem", fontWeight: 500,
        padding: "7px 18px", borderRadius: "999px", cursor: "pointer",
        border: active ? "1px solid #EA580C" : "1px solid rgba(0,0,0,0.1)",
        background: active ? "#FFF7ED" : "#FFFFFF",
        color: active ? "#EA580C" : "#71717A",
        transition: "all 0.15s ease",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      {label}
    </button>
  )
}
