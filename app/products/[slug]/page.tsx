import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"
import Link from "next/link"
import { notFound } from "next/navigation"

const products = {
  "a60-window": {
    title: "A60 Window",
    description: "Windows are designed mainly for mounting, fastening or sealing in hull.",
    features: "Windows are designed according to IMO 754 (96).",
    packing:
      "Windows for existing are stored primed (Shop primer). Any other requirements to be specified by customer.",
    images: ["/a60-window-1.png", "/a60-window-2.png", "/a60-window-3.png", "/a60-window-4.png"],
    orderInfo: {
      title: "When placing an order, following information to be given:",
      requirements: [
        "Dimensions of window (clear light or maximum cut out)",
        "Type of window is for the opening or is not for opening",
        "Opening direction is left hinged or is right hinged",
        "Glass type (single, laminated, or toughened, etc.)",
        "Any other requirements like frame as provided",
      ],
    },
  },
  "a0-window": {
    title: "A0 Window",
    description: "A0 Windows designed for marine applications with standard specifications.",
    features: "Designed according to marine standards for optimal performance.",
    packing: "Standard marine packaging with protective coating.",
    images: ["/a0-window-1.png", "/a0-window-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Standard marine window specifications", "Custom sizing available"],
    },
  },
  "opening-side-scuttles": {
    title: "Opening Side Scuttles",
    description: "Side scuttles designed for opening functionality in marine environments.",
    features: "Robust opening mechanism suitable for marine conditions.",
    packing: "Marine grade packaging with corrosion protection.",
    images: ["/opening-scuttles-1.png", "/opening-scuttles-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Opening direction specification", "Size requirements"],
    },
  },
  "non-opening-special-shaped": {
    title: "Non Opening Special Shaped",
    description: "Custom shaped windows designed for special marine applications.",
    features: "Specially designed for unique architectural requirements in marine vessels.",
    packing: "Custom packaging based on shape and size requirements.",
    images: ["/special-shaped-1.png", "/special-shaped-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Detailed drawings required", "Material specifications", "Installation requirements"],
    },
  },
  "non-opening-side-scuttles": {
    title: "Non Opening Side Scuttles",
    description: "Fixed side scuttles for marine applications without opening mechanism.",
    features: "Robust construction for permanent installation in marine environments.",
    packing: "Standard marine packaging with protective coating.",
    images: ["/non-opening-scuttles-1.png", "/non-opening-scuttles-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Size specifications", "Glass type requirements", "Frame material"],
    },
  },
  "non-opening-window": {
    title: "Non Opening Window",
    description: "Fixed windows designed for marine applications without opening functionality.",
    features: "Designed for maximum structural integrity and weather resistance.",
    packing: "Marine grade packaging with corrosion protection.",
    images: ["/non-opening-window-1.png", "/non-opening-window-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Window dimensions", "Glass specifications", "Frame requirements"],
    },
  },
  "inward-opening-window": {
    title: "Inward Opening Window",
    description: "Windows designed to open inward for marine applications.",
    features: "Inward opening mechanism suitable for marine environments.",
    packing: "Protective packaging for opening mechanisms.",
    images: ["/inward-opening-1.png", "/inward-opening-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Opening direction", "Handle specifications", "Glass type"],
    },
  },
  "outward-opening-window": {
    title: "Outward Opening Window",
    description: "Windows designed to open outward for marine applications.",
    features: "Outward opening mechanism with weather sealing.",
    packing: "Marine grade packaging with mechanism protection.",
    images: ["/outward-opening-1.png", "/outward-opening-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Opening specifications", "Weather sealing requirements", "Handle type"],
    },
  },
  "fire-rated-glass": {
    title: "A0, A30, A60 Fire Rated Glass",
    description: "Fire rated glass solutions for marine safety applications.",
    features: "Certified fire resistance according to marine safety standards.",
    packing: "Special packaging for fire rated glass protection.",
    images: ["/fire-rated-glass-1.png", "/fire-rated-glass-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Fire rating requirements", "Glass dimensions", "Certification needs"],
    },
  },
  "elliptical-shaped-window": {
    title: "Elliptical Shaped Window",
    description: "Elliptical windows for aesthetic marine applications.",
    features: "Custom elliptical design for unique architectural requirements.",
    packing: "Custom packaging for elliptical shapes.",
    images: ["/elliptical-window-1.png", "/elliptical-window-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Exact dimensions", "Ellipse specifications", "Installation method"],
    },
  },
  "heated-emi-curved-glasses": {
    title: "Heated, EMI, Curved Glasses",
    description: "Specialized glass solutions with heating and EMI protection.",
    features: "Advanced glass technology for marine bridge applications.",
    packing: "Specialized packaging for electronic components.",
    images: ["/heated-glass-1.png", "/heated-glass-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Heating specifications", "EMI requirements", "Curve specifications"],
    },
  },
  "vertical-sliding-window": {
    title: "Vertical Sliding Window",
    description: "Vertically sliding windows for marine applications.",
    features: "Smooth vertical sliding mechanism for marine environments.",
    packing: "Protective packaging for sliding mechanisms.",
    images: ["/vertical-sliding-1.png", "/vertical-sliding-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Sliding range", "Locking mechanism", "Weather sealing"],
    },
  },
  "horizontal-sliding-window": {
    title: "Horizontal Sliding Window",
    description: "Horizontally sliding windows for marine applications.",
    features: "Robust horizontal sliding system for marine use.",
    packing: "Marine grade packaging for sliding components.",
    images: ["/horizontal-sliding-1.png", "/horizontal-sliding-2.png"],
    orderInfo: {
      title: "Order Information:",
      requirements: ["Sliding specifications", "Track requirements", "Handle type"],
    },
  },
  "installation-methods": {
    title: "Installation Methods",
    description: "Comprehensive installation solutions for marine windows and scuttles.",
    features: "Professional installation guidance and methods.",
    packing: "Installation hardware and documentation included.",
    images: ["/installation-1.png", "/installation-2.png"],
    orderInfo: {
      title: "Installation Information:",
      requirements: ["Installation type", "Hardware requirements", "Technical support needs"],
    },
  },
  accessories: {
    title: "Accessories",
    description: "Complete range of accessories for marine windows and scuttles.",
    features: "High quality accessories for marine window systems.",
    packing: "Individual packaging for each accessory type.",
    images: ["/accessories-1.png", "/accessories-2.png"],
    orderInfo: {
      title: "Accessory Information:",
      requirements: ["Accessory type", "Compatibility requirements", "Quantity needed"],
    },
  },
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products[params.slug as keyof typeof products]

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Product Categories */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product & Solutions</h3>
              <div className="space-y-2">
                {Object.keys(products).map((slug, index) => {
                  const item = products[slug as keyof typeof products]
                  return (
                    <Link
                      key={index}
                      href={`/products/${slug}`}
                      className={`block text-sm py-1 transition-colors duration-200 ${
                        params.slug === slug ? "text-blue-500 font-medium" : "text-gray-600 hover:text-blue-500"
                      }`}
                    >
                      {item.title}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Aim</h3>
                  <p className="text-gray-700 mb-6">{product.description}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Features</h3>
                  <p className="text-gray-700 mb-6">{product.features}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Packing</h3>
                  <p className="text-gray-700">{product.packing}</p>
                </div>

                <div className="flex justify-center">
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.title}
                    className="w-64 h-64 object-contain"
                  />
                </div>
              </div>

              {/* Product Images Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {product.images.slice(1).map((image, index) => (
                  <div key={index} className="flex justify-center">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${product.title} ${index + 2}`}
                      className="w-64 h-64 object-contain"
                    />
                  </div>
                ))}
              </div>

              {/* Order Information */}
              <div className="bg-gray-50 p-8 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">{product.title}</h2>
                    <div className="flex justify-center">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.title}
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{product.orderInfo.title}</h3>
                    <ul className="space-y-2">
                      {product.orderInfo.requirements.map((req, index) => (
                        <li key={index} className="text-gray-700 text-sm">
                          - {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CookieNotice />
    </div>
  )
}
