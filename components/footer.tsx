import { Facebook, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8">
            <div className="flex items-center justify-center">
              <img src="/sgt-logo-official.png" alt="SGT Logo" className="w-16 h-16 mr-4 object-contain" />
              <span className="text-2xl font-light text-gray-800">SHIP WINDOWS GLASS TECH</span>
            </div>
          </div>

          <p className="text-gray-600 mb-8 text-sm">Ship Windows Glass Tech</p>

          <div className="mb-8">
            <h3 className="font-semibold text-gray-800 mb-2">Address</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Akşemsettin Mah. Alpaslan Cad. Yasin Sk. No:25 Sultanbeyli / İST.
            </p>
          </div>

          <div className="text-gray-600 text-sm mb-8">
            <span>Tel. +90 216 487 42 42 pbx / Mobile: +90 532 453 53 00</span>
            <br />
            <span>Web: </span>
            <a href="https://www.shipglasstech.com" className="text-blue-500 hover:text-blue-600">
              www.shipglasstech.com
            </a>
            <br />
            <span>Email: </span>
            <a href="mailto:senol.cinar@shipglasstech.com" className="text-blue-500 hover:text-blue-600">
              senol.cinar@shipglasstech.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 py-4">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-white text-xs">
            <div className="flex flex-wrap items-center gap-4 mb-4 md:mb-0">
              <span>
                © Copyright 2021 - SHIP WINDOWS GLASS TECH | All Rights Reserved. Software & Design - Powered by Much
                Better
              </span>
              <span>•</span>
              <a href="#" className="hover:text-gray-300">
                Privacy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300">
                Terms of Use
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300">
                Site Map
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-gray-300">
                <Linkedin size={16} />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Facebook size={16} />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
