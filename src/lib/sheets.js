// ── Google Sheets CSV fetcher ─────────────────────────────────────────────────
// Publish your sheet as CSV: File → Share → Publish to web → CSV
// Then set VITE_SHEETS_URL in .env:
//   VITE_SHEETS_URL=https://docs.google.com/spreadsheets/d/.../pub?gid=0&single=true&output=csv
//
// Expected sheet column order (17 columns) — use EXACTLY these headers in Row 1:
//
//   name | brand | type | price | condition | image
//   | available | ram | storage | battery | camera | display
//   | color | warranty | includes | featured | emi
//
//   featured : type TRUE for exactly ONE phone → becomes the big featured hero card
//   emi      : type TRUE to show "EMI Available" badge on that phone's card
//   includes : pipe-separated list → e.g.  Original Box|Charger|Warranty Card
//   available: TRUE = in stock and buyable | FALSE = show as sold out
//
// ── Image URLs supported ──────────────────────────────────────────────────────
//   Cloudinary:   https://res.cloudinary.com/your-cloud/image/upload/...  ← best
//   Google Drive: https://drive.google.com/file/d/FILEID/view?...         ← auto-converted
//   Any public image URL works.
//
//   For Google Drive: File must be shared → "Anyone with the link → Viewer"

// ── Proper CSV row parser ─────────────────────────────────────────────────────
// Handles quoted fields with commas inside them, e.g. "₹72,999" or "Box, Cable"
function parseCSVRow(row) {
  const cols  = []
  let   cur   = ""
  let   inQ   = false        // are we currently inside double-quotes?

  for (let i = 0; i < row.length; i++) {
    const ch = row[i]

    if (ch === '"') {
      // Two double-quotes inside quotes = escaped quote character ("")
      if (inQ && row[i + 1] === '"') { cur += '"'; i++ }
      else inQ = !inQ
    } else if (ch === ',' && !inQ) {
      cols.push(cur.trim())
      cur = ""
    } else {
      cur += ch
    }
  }
  cols.push(cur.trim())   // push the last field
  return cols
}

// ── Image URL resolver ────────────────────────────────────────────────────────
// Converts Google Drive share links into directly embeddable image URLs.
// Cloudinary and other direct URLs are passed through unchanged.
// IMPORTANT: Drive file must be shared → "Anyone with the link → Viewer"
//
// Google Drive has two embeddable image endpoints:
//   1. /uc?export=view&id=FILE_ID          — works in most browsers, no auth
//   2. /thumbnail?id=FILE_ID&sz=w800       — fallback if uc is blocked
// We store the file ID in a data-attribute so PhoneCard can retry on error.

export function driveIdFromUrl(url) {
  if (!url) return null
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileMatch) return fileMatch[1]
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (idMatch && url.includes("drive.google.com")) return idMatch[1]
  return null
}

function resolveImageUrl(url) {
  if (!url) return ""

  // Already a direct thumbnail link — normalise sz and leave it
  if (url.includes("drive.google.com/thumbnail")) {
    // Ensure we have the right size param
    const m = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
    if (m) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w600`
    return url
  }

  // Already a uc link — convert to thumbnail (uc serves HTML warning for large files)
  if (url.includes("drive.google.com/uc?")) {
    const m = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
    if (m) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w600`
    return url
  }

  // Google Drive share link:  .../file/d/FILE_ID/view?...
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileMatch) {
    // thumbnail endpoint: designed for direct <img> embedding, no CORS issues
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w600`
  }

  // Google Drive open link:  .../open?id=FILE_ID
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (idMatch && url.includes("drive.google.com")) {
    return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w600`
  }

  return url   // Cloudinary, picsum, or any other direct URL — use as-is
}


// ── Main fetch function ───────────────────────────────────────────────────────
export async function fetchPhones() {
  const url = import.meta.env.VITE_SHEETS_URL
  if (!url || url.includes("YOUR_SHEET_ID")) {
    return []   // no sheet configured — fall back to DEMO_ITEMS in PhoneGrid
  }

  try {
    const res  = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    const rows = text.trim().split("\n").slice(1)  // skip header row

    return rows
      .filter(row => row.trim())
      .map((row) => {
        // ← use proper CSV parser so "₹72,999" doesn't break column alignment
        const cols = parseCSVRow(row)

        const [
          name, brand, type, price, condition, imageRaw,
          available, ram, storage, battery, camera, display,
          color, warranty, includesRaw, featuredRaw, emiRaw,
        ] = cols

        return {
          id:        `${brand || ""}-${name || ""}`.toLowerCase().replace(/\s+/g, "-"),
          name:       name       || "",
          brand:      brand      || "",
          type:       type       || "Phone",
          price:      price      || "",
          condition:  condition  || "Good",
          image:      resolveImageUrl(imageRaw),   // ← handles Drive + Cloudinary
          available:  available?.toUpperCase() === "TRUE",
          featured:   featuredRaw?.toUpperCase() === "TRUE",
          emi:        emiRaw?.toUpperCase() === "TRUE",
          ram:        ram        || "",
          storage:    storage    || "",
          battery:    battery    || "",
          camera:     camera     || "",
          display:    display    || "",
          color:      color      || "",
          warranty:   warranty   || "6 Months",
          includes:   includesRaw
            ? includesRaw.split("|").map(s => s.trim()).filter(Boolean)
            : [],
        }
      })
  } catch (err) {
    console.warn("[Phone Factory] Could not fetch Google Sheets data:", err.message)
    return []   // fall back to DEMO_ITEMS
  }
}
