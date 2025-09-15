import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"
import { NewsSection } from "@/components/news-section"

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">NEWS</h1>
          <p className="text-gray-600 text-lg">Industry news from around the world, selected by us.</p>
        </div>
        <NewsSection />
      </main>
      <Footer />
      <CookieNotice />
    </div>
  )
}
