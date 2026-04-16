import Navbar          from "./components/ui/Navbar"
import PromoBanner      from "./components/ui/PromoBanner"
import Hero             from "./components/sections/Hero"
import TrustBadges      from "./components/sections/TrustBadges"
import PhoneGrid        from "./components/sections/PhoneGrid"
import Branches         from "./components/sections/Branches"
import Instagram        from "./components/sections/Instagram"
import Contact          from "./components/sections/Contact"
import Footer           from "./components/Footer"
import WhatsAppFloat    from "./components/ui/WhatsAppFloat"
import { useFestivalTheme } from "./hooks/useFestivalTheme"

export default function App() {
  const { theme } = useFestivalTheme()

  return (
    <main
      data-theme={theme}
      style={{ background: "var(--bg-base)", color: "var(--text-primary)", minHeight: "100dvh" }}
      className="font-sans"
    >
      <PromoBanner />
      <Navbar />
      <Hero />
      <TrustBadges />
      <PhoneGrid />
      <Branches />
      <Instagram />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
