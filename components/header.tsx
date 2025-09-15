"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useState, useRef, useEffect } from "react"

export function Header() {
  const pathname = usePathname()
  const [showProductsDropdown, setShowProductsDropdown] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const products = [
    { name: "A60 Window", slug: "a60-window" },
    { name: "A0 Window", slug: "a0-window" },
    { name: "Opening Side Scuttles", slug: "opening-side-scuttles" },
    { name: "Non Opening Special Shaped", slug: "non-opening-special-shaped" },
    { name: "Non Opening Side Scuttles", slug: "non-opening-side-scuttles" },
    { name: "Non Opening Window", slug: "non-opening-window" },
    { name: "Inward Opening Window", slug: "inward-opening-window" },
    { name: "Outward Opening Window", slug: "outward-opening-window" },
    { name: "A0, A30, A60 Fire Rated Glass", slug: "fire-rated-glass" },
    { name: "Elliptical Shaped Window", slug: "elliptical-shaped-window" },
    { name: "Heated, EMI, Curved Glasses", slug: "heated-emi-curved-glasses" },
    { name: "Vertical Sliding Window", slug: "vertical-sliding-window" },
    { name: "Horizontal Sliding Window", slug: "horizontal-sliding-window" },
    { name: "Installation Methods", slug: "installation-methods" },
    { name: "Accessories", slug: "accessories" },
  ]

  const allContent = [
    ...products.map((p) => ({ ...p, type: "product", url: `/products/${p.slug}` })),
    { name: "Company", slug: "company", type: "page", url: "/company" },
    { name: "News & Media", slug: "news", type: "page", url: "/news" },
    { name: "Online Catalog", slug: "catalog", type: "page", url: "/catalog" },
    { name: "Certificates", slug: "certificates", type: "page", url: "/certificates" },
    { name: "Marine Windows", slug: "marine-windows", type: "content", url: "/products" },
    { name: "Ship Portholes", slug: "ship-portholes", type: "content", url: "/products" },
    { name: "Side Scuttles", slug: "side-scuttles", type: "content", url: "/products" },
  ]

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = allContent.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
      setSearchResults(filtered.slice(0, 8))
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  useEffect(() => {
    if (showSearch && searchRef.current) {
      searchRef.current.focus()
    }
  }, [showSearch])

  let dropdownTimeout: NodeJS.Timeout

  const handleMouseEnter = () => {
    clearTimeout(dropdownTimeout)
    setShowProductsDropdown(true)
  }

  const handleMouseLeave = () => {
    dropdownTimeout = setTimeout(() => {
      setShowProductsDropdown(false)
    }, 150)
  }

  return (
    <header className="w-full bg-white shadow-sm relative z-50">
      <nav className="flex items-center justify-between px-4 py-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <img src="/sgt-logo-official.png" alt="SGT Logo" className="w-16 h-16 mr-3 object-contain" />
            <div className="flex flex-col">
              <span className="text-blue-500 font-bold text-lg leading-tight">SHIP WINDOWS</span>
              <span className="text-blue-500 font-bold text-lg leading-tight">GLASS TECH</span>
            </div>
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className={`font-medium transition-colors ${
              isActive("/") ? "text-blue-500 border-b-2 border-blue-500 pb-1" : "text-gray-700 hover:text-blue-500"
            }`}
          >
            Home
          </Link>
          <Link
            href="/company"
            className={`font-medium transition-colors ${
              isActive("/company")
                ? "text-blue-500 border-b-2 border-blue-500 pb-1"
                : "text-gray-700 hover:text-blue-500"
            }`}
          >
            Company
          </Link>
          <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} ref={dropdownRef}>
            <Link
              href="/products"
              className={`font-medium transition-colors ${
                isActive("/products")
                  ? "text-blue-500 border-b-2 border-blue-500 pb-1"
                  : "text-gray-700 hover:text-blue-500"
              }`}
            >
              Products
            </Link>

            {showProductsDropdown && (
              <div
                className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl border rounded-lg z-50"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-blue-500 font-semibold mb-3">Products & Solutions</h3>
                      {products.slice(0, 8).map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="block py-2 px-2 text-sm text-gray-700 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors"
                          onClick={() => setShowProductsDropdown(false)}
                        >
                          {product.name}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <h3 className="text-blue-500 font-semibold mb-3">Products & Solutions</h3>
                      {products.slice(8).map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="block py-2 px-2 text-sm text-gray-700 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors"
                          onClick={() => setShowProductsDropdown(false)}
                        >
                          {product.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link
            href="/news"
            className={`font-medium transition-colors ${
              isActive("/news") ? "text-blue-500 border-b-2 border-blue-500 pb-1" : "text-gray-700 hover:text-blue-500"
            }`}
          >
            News & Media
          </Link>
          <Link
            href="/catalog"
            className={`font-medium transition-colors ${
              isActive("/catalog")
                ? "text-blue-500 border-b-2 border-blue-500 pb-1"
                : "text-gray-700 hover:text-blue-500"
            }`}
          >
            Online Catalog
          </Link>
          <Link
            href="/certificates"
            className={`font-medium transition-colors ${
              isActive("/certificates")
                ? "text-blue-500 border-b-2 border-blue-500 pb-1"
                : "text-gray-700 hover:text-blue-500"
            }`}
          >
            Certificates
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <button
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search className="w-5 h-5 text-gray-600" />
            </button>

            {showSearch && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white shadow-xl border rounded-lg z-50">
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <input
                      ref={searchRef}
                      type="text"
                      placeholder="Search products, pages..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => {
                        setShowSearch(false)
                        setSearchQuery("")
                        setSearchResults([])
                      }}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>

                  {searchResults.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Search Results</h4>
                      {searchResults.map((result, index) => (
                        <Link
                          key={index}
                          href={result.url}
                          className="block p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          onClick={() => {
                            setShowSearch(false)
                            setSearchQuery("")
                            setSearchResults([])
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">{result.name}</span>
                            <span className="text-xs text-blue-500 capitalize">{result.type}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {searchQuery.trim() && searchResults.length === 0 && (
                    <div className="text-sm text-gray-500 text-center py-4">No results found for "{searchQuery}"</div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link href="/contact">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 text-sm font-medium rounded-lg">
              Contact Us
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  )
}
