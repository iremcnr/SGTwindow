import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="relative h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-700/90 to-cyan-800/90"></div>
          <div className="absolute -left-20 -top-20 w-96 h-96 opacity-20">
            <img
              src="/company-marine-equipment-1.png"
              alt="Marine Equipment"
              className="w-full h-full object-contain transform rotate-12"
            />
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 opacity-20">
            <img
              src="/company-marine-equipment-2.png"
              alt="Marine Equipment"
              className="w-full h-full object-contain transform -rotate-12"
            />
          </div>
          <div className="absolute left-1/4 top-1/4 w-64 h-64 opacity-15">
            <img
              src="/company-marine-equipment-3.png"
              alt="Marine Equipment"
              className="w-full h-full object-contain transform rotate-45"
            />
          </div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-8 animate-fade-in">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Company</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100 leading-relaxed animate-slide-up">
            Our company, which was established in 1989 with the understanding of
            <br />
            Quality Service and Quality Products, started to produce Ship Portholes
            <br />
            and Windows in 2004 with the brand SHIP WINDOWS GLASS TECH.
          </p>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-2 h-2 bg-cyan-300 rounded-full animate-float"
            style={{ left: "10%", top: "20%", animationDelay: "0s" }}
          ></div>
          <div
            className="absolute w-1 h-1 bg-white rounded-full animate-float"
            style={{ left: "80%", top: "30%", animationDelay: "1s" }}
          ></div>
          <div
            className="absolute w-3 h-3 bg-blue-300 rounded-full animate-float"
            style={{ left: "60%", top: "70%", animationDelay: "2s" }}
          ></div>
          <div
            className="absolute w-1 h-1 bg-cyan-200 rounded-full animate-float"
            style={{ left: "20%", top: "80%", animationDelay: "3s" }}
          ></div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* History Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">History</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              With over 30 years of experience, with the understanding of always keeping quality and customer
              satisfaction at the top, in its 3000 m2 production facility located in Istanbul / Turkey, with its
              advanced equipment, experienced and strong team, including architects and engineers, it can meet the
              sector's needs in a timely manner and is able to respond in a quality manner.
            </p>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Work Areas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Cruise Ships
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Yachts
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Military Ships
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Dry Cargo Ships
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Container Ships
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Chemical Tankers
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Tugboats
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Ferries
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Special Purpose Ships
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Fishing Vessels
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Semi-submarine Vessels
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    And other watercraft
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Pride</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our products are preferred by shipyards and ship owners in many countries of the world as well as
                Turkey.
              </p>
              <p className="text-gray-700 leading-relaxed">
                It is really proud to know that thousands of ships equipped with the products we have presented to your
                attention in our catalog and on our website are safely navigating the world's seas.
              </p>
            </div>
          </div>

          {/* Certificates Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Certificates</h3>
            <p className="text-gray-700 leading-relaxed">
              Our company provides all kinds of services in the sector with its wide product range, which has
              successfully passed all the necessary tests and has all kinds of certificates.
            </p>
          </div>
        </div>

        {/* Company Info */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">SGT</span>
            </div>
            <span className="text-blue-500 font-semibold text-2xl">SHIP WINDOWS GLASS TECH</span>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-2">Ship Windows Glass Tech</p>
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Address</h4>
            <p className="text-gray-700">Akşemsettin Mah. Alpaslan Cad. Yasin Sk. No:25 Sultanbeyli / İST.</p>
            <p className="text-gray-700 mt-2">Tel. +90 216 487 42 42 pbx / Mobile: +90 532 453 53 00</p>
            <p className="text-gray-700 mt-2">
              Web:{" "}
              <a href="https://www.shipglasstech.com" className="text-blue-500 hover:text-blue-600">
                www.shipglasstech.com
              </a>
            </p>
            <p className="text-gray-700 mt-2">
              Email:{" "}
              <a href="mailto:senol.cinar@shipglasstech.com" className="text-blue-500 hover:text-blue-600">
                senol.cinar@shipglasstech.com
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <CookieNotice />
    </div>
  )
}
