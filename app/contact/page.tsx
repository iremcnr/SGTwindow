import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieNotice } from "@/components/cookie-notice"
import { Mail, Phone, MapPin, Globe } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="relative h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-700/90 to-cyan-800/90"></div>
          <div className="absolute -left-20 -top-20 w-96 h-96 opacity-20">
            <img
              src="/marine-porthole-window-with-metal-frame-and-glass.png"
              alt="Marine Equipment"
              className="w-full h-full object-contain transform rotate-12"
            />
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 opacity-30">
            <img
              src="/sgt-logo-official.png"
              alt="SGT Logo"
              className="w-full h-full object-contain transform -rotate-12 filter brightness-125"
            />
          </div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-8 animate-fade-in">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Us</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100 leading-relaxed animate-slide-up">
            Get in touch with SHIP WINDOWS GLASS TECH
            <br />
            for all your marine window and glass solutions
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Contact us for all your marine window and glass technology needs. Our experienced team is ready to
                assist you with professional solutions.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-700">
                    Akşemsettin Mah. Alpaslan Cad. Yasin Sk. No:25
                    <br />
                    Sultanbeyli / İSTANBUL
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                  <p className="text-gray-700">
                    Tel:{" "}
                    <a href="tel:+902164874242" className="text-blue-500 hover:text-blue-600">
                      +90 216 487 42 42 pbx
                    </a>
                    <br />
                    Mobile:{" "}
                    <a href="tel:+905324535300" className="text-blue-500 hover:text-blue-600">
                      +90 532 453 53 00
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-700">
                    <a href="mailto:senol.cinar@shipglasstech.com" className="text-blue-500 hover:text-blue-600">
                      senol.cinar@shipglasstech.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Website</h3>
                  <p className="text-gray-700">
                    <a
                      href="https://www.shipglasstech.com"
                      className="text-blue-500 hover:text-blue-600"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      www.shipglasstech.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Factory Manager</h3>
              <p className="text-blue-800">Şenol ÇINAR</p>
            </div>
          </div>

          {/* Map */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Location</h2>
              <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps?q=Akşemsettin+Mah.+Alpaslan+Cad.+Yasin+Sk.+No:25+Sultanbeyli+İstanbul&output=embed&z=16"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SHIP WINDOWS GLASS TECH Location"
                ></iframe>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>09:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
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
