import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"
import Link from "next/link"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="relative h-96 bg-gradient-to-r from-gray-800 to-gray-600 flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0">
          <img src="/products-hero-marine.png" alt="Marine Architecture" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-6xl font-bold text-white mb-4">Products</h1>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Column */}
          <div>
            <h2 className="text-2xl font-semibold text-blue-500 mb-8">Products & Solutions</h2>
            <div className="space-y-4">
              {[
                { name: "A60 Window", slug: "a60-window" },
                { name: "A0 Window", slug: "a0-window" },
                { name: "Opening Side Scuttles", slug: "opening-side-scuttles" },
                { name: "Non Opening Special Shaped", slug: "non-opening-special-shaped" },
                { name: "Non Opening Side Scuttles", slug: "non-opening-side-scuttles" },
                { name: "Non Opening Window", slug: "non-opening-window" },
                { name: "Inward Opening Window", slug: "inward-opening-window" },
                { name: "Outward Opening Window", slug: "outward-opening-window" },
              ].map((product, index) => (
                <div key={index} className="group cursor-pointer">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-gray-700 hover:text-blue-500 transition-colors duration-200 text-lg leading-relaxed block"
                  >
                    {product.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h2 className="text-2xl font-semibold text-blue-500 mb-8">Products & Solutions</h2>
            <div className="space-y-4">
              {[
                { name: "A0, A30, A60 Fire Rated Glass", slug: "fire-rated-glass" },
                { name: "Elliptical Shaped Window", slug: "elliptical-shaped-window" },
                { name: "Heated, EMI, Curved Glasses", slug: "heated-emi-curved-glasses" },
                { name: "Vertical Sliding Window", slug: "vertical-sliding-window" },
                { name: "Horizontal Sliding Window", slug: "horizontal-sliding-window" },
                { name: "Installation Methods", slug: "installation-methods" },
                { name: "Accessories", slug: "accessories" },
              ].map((product, index) => (
                <div key={index} className="group cursor-pointer">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-gray-700 hover:text-blue-500 transition-colors duration-200 text-lg leading-relaxed block"
                  >
                    {product.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Product & Solutions</h3>
          <div className="bg-gray-50 p-8 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              Non Opening Window solutions designed for marine applications with the highest quality standards. Our
              comprehensive range includes fire-rated glass options, specialized shapes, and installation methods
              tailored to meet the demanding requirements of the maritime industry.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <CookieNotice />
    </div>
  )
}
