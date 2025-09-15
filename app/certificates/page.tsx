import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Certificates</h1>
          <p className="text-gray-600 text-lg">Our quality certifications and standards compliance.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quality Assurance</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our company provides all kinds of services in the sector with its wide product range, which has
              successfully passed all the necessary tests and has all kinds of certificates.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">ISO Certifications</h3>
                <p className="text-gray-600">International quality management standards compliance</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Marine Standards</h3>
                <p className="text-gray-600">Compliance with international marine safety standards</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Testing Certificates</h3>
                <p className="text-gray-600">All products undergo rigorous testing procedures</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quality Control</h3>
                <p className="text-gray-600">Continuous quality monitoring and improvement</p>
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
