import { useFestivalTheme } from "../../hooks/useFestivalTheme"

export default function PromoBanner() {
  const { promo, emoji, theme } = useFestivalTheme()

  // Theme-based background
  const bg = theme === "diwali"   ? "linear-gradient(90deg, #92400E, #B45309, #92400E)"
           : theme === "holi"     ? "linear-gradient(90deg, #9D174D, #BE185D, #9D174D)"
           : theme === "national" ? "linear-gradient(90deg, #92400E, #B45309, #15803D)"
           : theme === "new-year" ? "linear-gradient(90deg, #4C1D95, #6D28D9, #4C1D95)"
           : theme === "navratri" ? "linear-gradient(90deg, #991B1B, #DC2626, #991B1B)"
           : "#111111" // default

  return (
    <div
      id="pf-promo-banner"
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        height: "40px",
        zIndex: 105,
        background: bg,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "0 16px",
        overflow: "hidden",
      }}
    >
      {/* Animated shimmer on default */}
      {theme === "default" && (
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
          animation: "pf-shimmer-banner 3s ease-in-out infinite",
        }} />
      )}

      <p style={{
        fontFamily: "Outfit, sans-serif",
        fontSize: "0.8rem",
        color: "rgba(255,255,255,0.92)",
        margin: 0,
        textAlign: "center",
        letterSpacing: "0.01em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}>
        {promo}
      </p>

      <style>{`
        @keyframes pf-shimmer-banner {
          0%,100% { opacity: 0.3; }
          50%      { opacity: 1; }
        }
        @media (max-width: 640px) {
          #pf-promo-banner p { font-size: 0.7rem !important; }
        }
        @media (max-width: 400px) {
          #pf-promo-banner p {
            font-size: 0.65rem !important;
            letter-spacing: 0 !important;
          }
        }
      `}</style>
    </div>
  )
}
