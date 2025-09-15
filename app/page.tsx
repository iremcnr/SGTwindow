import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { NewsSection } from "@/components/news-section"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <Header />
      <main>
        <HeroSection />
        <NewsSection />
      </main>
      <Footer />
      <CookieNotice />
    </div>
  )
}
