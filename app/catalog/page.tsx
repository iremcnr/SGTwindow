"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, X, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CatalogPage() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)

  const playPageFlipSound = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }

      const audioContext = audioContextRef.current
      if (audioContext.state === "suspended") {
        audioContext.resume()
      }

      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1)

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
    } catch (error) {
      console.log("Ses çalınamadı:", error)
    }
  }

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const catalogPages = [
    {
      title: "Contents",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/20 to-black/30"></div>
            <div className="text-center text-white z-10 relative">
              <div className="mb-8 flex justify-center">
                <img
                  src="/sgt-logo-official.png"
                  alt="SGT Ship Windows Glass Tech"
                  className="w-48 h-48 object-contain drop-shadow-2xl filter brightness-110 contrast-110"
                />
              </div>
              <div className="text-2xl font-light tracking-widest opacity-90">PROFESSIONAL MARINE SOLUTIONS</div>
              <div className="w-32 h-1 bg-white/80 mx-auto mt-6 rounded-full shadow-lg"></div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>

          <div className="w-1/2 bg-white p-12 relative">
            <div className="absolute top-8 right-8">
              <h1 className="text-3xl font-bold text-gray-800 transform -rotate-90 origin-right tracking-wide">
                Index
              </h1>
            </div>

            <div className="mt-20 space-y-4">
              {[
                { name: "Non Opening Side Scuttles", page: "1" },
                { name: "Opening Side Scuttles", page: "3" },
                { name: "Non Opening Window", page: "5" },
                { name: "Inward Opening Window", page: "7" },
                { name: "Outward Opening Window", page: "9" },
                { name: "Non Opening Special Shaped", page: "11" },
                { name: "Sliding Windows", page: "13" },
                { name: "A60 Window", page: "15" },
                { name: "A0 Window", page: "17" },
                { name: "Elliptical Shape Window", page: "19" },
                { name: "Heated, EMI, Bulletproof Glass", page: "21" },
                { name: "Accessories - Our Company", page: "23" },
                { name: "Certificates", page: "25" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b border-gray-200 pb-3 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                >
                  <span className="font-medium text-gray-800 text-base">{item.name}</span>
                  <span className="font-bold text-blue-600 text-lg bg-blue-100 px-3 py-1 rounded-full">
                    {item.page}
                  </span>
                </div>
              ))}
            </div>

            <div className="absolute bottom-8 right-8 text-gray-400 text-sm">Side Scuttles & Ship Windows</div>
          </div>
        </div>
      ),
    },
    {
      title: "About Us",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/marine-porthole-window-with-metal-frame-and-glass.png"
              alt="Marine Porthole"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <p className="text-base font-semibold mb-4 text-blue-100">
                Our company, which was established in 1989 with the understanding of Quality Service and Quality
                Products, started to produce Ship Portholes and Windows in 2004 with the brand SHIP WINDOWS GLASS TECH.
              </p>

              <p className="text-xs">
                With over 30 years of experience, with the understanding of always keeping quality and customer
                satisfaction at the top, at its 3000 m² production facility located in Istanbul / Turkey, with its
                advanced equipment, experienced and strong team, including architects and engineers, it can meet the
                sector's needs in a timely manner and is able to respond in a quality manner.
              </p>

              <p className="text-xs">
                Our company provides all kinds of services in the sector with its wide product range, which has
                successfully passed all the necessary tests and has all kinds of certificates.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
                {[
                  "Cruise Ships",
                  "Yachts",
                  "Military Ships",
                  "Dry Cargo Ships",
                  "Container Ships",
                  "Chemical Tankers",
                  "Tugboats",
                  "Ferries",
                  "Special Purpose Ships",
                  "Fishing Vessels",
                  "Semi-submarine vessels",
                  "And other watercrafts",
                ].map((ship, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1 h-1 bg-blue-300 rounded-full"></div>
                    <span className="text-blue-100">{ship}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs mt-6">
                Our products are preferred by shipyards and ship owners in many countries of the world as well as
                Turkey.
              </p>

              <p className="text-xs">
                We are pleased to know that thousands of ships equipped with the products we have presented to your
                attention in our catalog and on our website are safely navigating the world's seas.
              </p>

              <div className="mt-8 pt-4 border-t border-blue-600/30">
                <p className="text-sm font-medium">
                  Regards,
                  <br />
                  <span className="text-blue-200 italic">Board of Management of SHIP WINDOWS GLASS TECH</span>
                </p>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden bg-gradient-to-br from-blue-50 to-white">
            <div className="h-full flex flex-col items-center justify-center p-8">
              <div className="mb-8">
                <img
                  src="/sgt-logo-official.png"
                  alt="SGT Ship Windows Glass Tech Logo"
                  className="w-64 h-64 object-contain drop-shadow-xl filter brightness-105"
                />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 tracking-wide">SHIP WINDOWS GLASS TECH</h2>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Professional marine window and glass solutions with international quality standards
                </p>
              </div>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">About Us</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Non Opening Side Scuttles",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/marine-non-opening-side-scuttle-technical-drawing.png"
              alt="Non Opening Side Scuttle Technical Drawing"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">Non Opening Side Scuttles</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Technical Specifications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Fixed marine window for permanent installation</li>
                    <li>• Robust aluminum or steel frame construction</li>
                    <li>• Tempered safety glass with marine grade sealing</li>
                    <li>• Corrosion resistant coating for marine environment</li>
                    <li>• Available in various sizes and configurations</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Applications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Passenger cabins and crew quarters</li>
                    <li>• Engine rooms and machinery spaces</li>
                    <li>• Bridge wings and navigation areas</li>
                    <li>• Galley and mess hall installations</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Standards & Certifications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• IMO SOLAS compliance</li>
                    <li>• Classification society approved</li>
                    <li>• Marine grade materials</li>
                    <li>• Quality tested for durability</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/large-marine-non-opening-side-scuttle-with-metal-f.png"
              alt="Large Marine Non Opening Side Scuttle"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Non Opening
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Opening Side Scuttles",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/marine-opening-side-scuttle-technical-drawing.png"
              alt="Opening Side Scuttle Technical Drawing"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">Opening Side Scuttles</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Features:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Hinged opening mechanism for ventilation</li>
                    <li>• Weatherproof sealing system</li>
                    <li>• Stainless steel hinges and hardware</li>
                    <li>• Easy operation handle mechanism</li>
                    <li>• Lockable for security purposes</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Construction:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Marine grade aluminum frame</li>
                    <li>• Tempered safety glass panel</li>
                    <li>• EPDM rubber gasket sealing</li>
                    <li>• Corrosion resistant finish</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Benefits:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Natural ventilation capability</li>
                    <li>• Emergency escape route option</li>
                    <li>• Enhanced crew comfort</li>
                    <li>• Reduced condensation issues</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/large-marine-opening-side-scuttle-with-handle-mech.png"
              alt="Large Marine Opening Side Scuttle"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Opening
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "A60 Fire Rated Windows",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/a60-window-1.png" alt="A60 Fire Rated Window" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">A60 Fire Rated Windows</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Fire Protection:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• A60 fire resistance rating (60 minutes)</li>
                    <li>• Prevents fire spread between compartments</li>
                    <li>• Heat insulation properties</li>
                    <li>• Smoke tight construction</li>
                    <li>• SOLAS Chapter II-2 compliant</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Technical Details:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Fire resistant glass with intumescent seals</li>
                    <li>• Steel frame with fire retardant coating</li>
                    <li>• Ceramic fiber insulation core</li>
                    <li>• Temperature resistant up to 1000°C</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Applications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Engine room boundaries</li>
                    <li>• Fire control stations</li>
                    <li>• Accommodation areas</li>
                    <li>• Safety equipment rooms</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/a60-window-2.png"
              alt="A60 Fire Rated Window Installation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                A60 Fire Rated
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Outward Opening Windows",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/outward-opening-1.png" alt="Outward Opening Window" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">Outward Opening Windows</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Design Features:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Outward opening mechanism for space saving</li>
                    <li>• Multi-point locking system</li>
                    <li>• Adjustable opening angle limitation</li>
                    <li>• Weather resistant sealing</li>
                    <li>• Ergonomic handle design</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Construction:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Marine grade aluminum profile</li>
                    <li>• Laminated safety glass</li>
                    <li>• Stainless steel hardware</li>
                    <li>• EPDM gasket system</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Advantages:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Maximum interior space utilization</li>
                    <li>• Easy cleaning from inside</li>
                    <li>• Excellent ventilation control</li>
                    <li>• Suitable for narrow spaces</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/outward-opening-2.png"
              alt="Outward Opening Window Detail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Outward Opening
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Non Opening Special Shaped",
      content: (
        <div className="h-full flex">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/special-shaped-1.png" alt="Special Shaped Window" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h2 className="text-2xl font-bold mb-6 text-blue-100">Non Opening Special Shaped</h2>

              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-blue-200 mb-2">Custom Design Solutions:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Elliptical shaped windows</li>
                    <li>• Rectangular with rounded corners</li>
                    <li>• Triangular configurations</li>
                    <li>• Custom geometric shapes</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-blue-200 mb-2">Technical Features:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Precision manufactured frames</li>
                    <li>• Watertight sealing system</li>
                    <li>• Structural integrity maintained</li>
                    <li>• IMO compliant materials</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-blue-200 mb-2">Applications:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Architectural design requirements</li>
                    <li>• Specialized vessel configurations</li>
                    <li>• Custom superstructure designs</li>
                    <li>• Aesthetic enhancement projects</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img src="/special-shaped-2.png" alt="Special Shaped Installation" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Special Shaped
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Sliding Windows",
      content: (
        <div className="h-full flex">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/sliding-window-1.png" alt="Sliding Window" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h2 className="text-2xl font-bold mb-6 text-blue-100">Sliding Windows</h2>

              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-blue-200 mb-2">Sliding Mechanisms:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Horizontal sliding operation</li>
                    <li>• Vertical sliding configurations</li>
                    <li>• Multi-panel sliding systems</li>
                    <li>• Smooth track mechanisms</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-blue-200 mb-2">Technical Specifications:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Stainless steel tracks</li>
                    <li>• Weather sealing systems</li>
                    <li>• Corrosion resistant materials</li>
                    <li>• Easy maintenance design</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-blue-200 mb-2">Advantages:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Space-saving operation</li>
                    <li>• Variable opening sizes</li>
                    <li>• Enhanced ventilation control</li>
                    <li>• Reduced swing clearance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img src="/sliding-window-2.png" alt="Sliding Window Detail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Sliding Windows
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "A0 Window",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/a0-window-1.png" alt="A0 Window Technical Drawing" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">A0 Window</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Technical Specifications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Material: Marine grade aluminum/steel frame</li>
                    <li>• Glass: Tempered safety glass 6-12mm thickness</li>
                    <li>• Sealing: EPDM rubber gaskets for watertight seal</li>
                    <li>• Standard sizes: Ø200-Ø500mm diameter range</li>
                    <li>• Pressure rating: Up to 0.5 bar water pressure</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Key Features:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Watertight and weatherproof design</li>
                    <li>• Corrosion resistant marine coating</li>
                    <li>• Easy installation with standard mounting</li>
                    <li>• Maintenance free operation</li>
                    <li>• Complies with IMO SOLAS regulations</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Applications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Engine rooms and machinery spaces</li>
                    <li>• Cargo holds and storage compartments</li>
                    <li>• Technical and utility rooms</li>
                    <li>• Below deck installations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img src="/a0-window-2.png" alt="A0 Window Installation" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                A0 Window
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Elliptical Shape Window - Installation Methods",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/elliptical-window-1.png"
              alt="Elliptical Window Technical Drawing"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">Elliptical Shape Window</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Design Features:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Elliptical geometry for enhanced aesthetics</li>
                    <li>• Custom dimensions to fit specific requirements</li>
                    <li>• Streamlined profile reduces wind resistance</li>
                    <li>• Optimal light transmission characteristics</li>
                    <li>• Architectural integration capabilities</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Installation Methods:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Flush mounting for smooth exterior finish</li>
                    <li>• Recessed installation for protected positioning</li>
                    <li>• Surface mounting with decorative trim</li>
                    <li>• Custom bracket systems available</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Applications:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Luxury yacht superstructures</li>
                    <li>• Cruise ship public areas</li>
                    <li>• Bridge wing installations</li>
                    <li>• Architectural feature windows</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/elliptical-window-2.png"
              alt="Elliptical Window Installation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Elliptical Window
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Heated, EMI, Bulletproof Glass",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img
              src="/heated-glass-1.png"
              alt="Heated Glass Technical Drawing"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold mb-4 text-blue-100">Heated, EMI, Bulletproof Glass</h3>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Heated Glass Features:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Integrated heating elements prevent ice formation</li>
                    <li>• Uniform heat distribution across glass surface</li>
                    <li>• Temperature control systems available</li>
                    <li>• Energy efficient low voltage operation</li>
                    <li>• Suitable for extreme weather conditions</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">EMI Shielding:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Electromagnetic interference protection</li>
                    <li>• Conductive coating technology</li>
                    <li>• Maintains optical clarity</li>
                    <li>• Military and commercial applications</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Bulletproof Protection:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Multi-layer laminated construction</li>
                    <li>• Various protection levels available</li>
                    <li>• Ballistic resistance certification</li>
                    <li>• Security and defense applications</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img src="/heated-glass-2.png" alt="Heated Glass Installation" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Special Glass
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Accessories - Our Company",
      content: (
        <div className="h-full flex bg-white">
          <div className="w-1/3 relative overflow-hidden">
            <img src="/marine-accessories-1.png" alt="Marine Accessories" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-6 left-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>

          <div className="w-1/3 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-600/10 to-black/20"></div>
            <div className="relative z-10 space-y-4 text-sm leading-relaxed">
              <h3 className="text-lg font-bold text-blue-100 mb-4">Marine Accessories & Services</h3>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Available Accessories:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Window sealing gaskets and rubber profiles</li>
                    <li>• Stainless steel window frames and handles</li>
                    <li>• Marine-grade glass panels (tempered, laminated)</li>
                    <li>• Window opening mechanisms and hinges</li>
                    <li>• Weather stripping and drainage systems</li>
                    <li>• Replacement parts for all window types</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Installation Services:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• Professional installation teams</li>
                    <li>• On-site installation guidance</li>
                    <li>• Training for installation teams</li>
                    <li>• Quality assurance inspections</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-200 mb-2">Our Commitment:</h4>
                  <ul className="text-xs space-y-1">
                    <li>• 30+ years of marine industry experience</li>
                    <li>• Quality products and reliable service</li>
                    <li>• Global shipping and support network</li>
                    <li>• Continuous innovation and development</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative overflow-hidden">
            <img src="/marine-accessories-2.png" alt="Company Overview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-900/20 to-blue-900/40"></div>
            <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
              <h2 className="text-2xl font-bold text-gray-800 transform rotate-90 origin-center bg-white/90 px-6 py-3 rounded-lg shadow-lg tracking-wide">
                Accessories
              </h2>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                SGT SHIP WINDOWS GLASS TECH
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Certificates",
      content: (
        <div className="h-full flex">
          <div className="w-1/2 p-6 bg-white">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Certificates</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-blue-600 mb-2">International Maritime Organization (IMO)</h3>
                <ul className="text-xs space-y-1 text-gray-700">
                  <li>• IMO A.754(18) - Fire Test Procedures</li>
                  <li>• IMO MSC.61(67) - Fire Safety Systems</li>
                  <li>• SOLAS Chapter II-2 - Fire Protection</li>
                </ul>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-green-600 mb-2">Classification Societies</h3>
                <ul className="text-xs space-y-1 text-gray-700">
                  <li>• Lloyd's Register (LR)</li>
                  <li>• Det Norske Veritas (DNV)</li>
                  <li>• American Bureau of Shipping (ABS)</li>
                  <li>• Bureau Veritas (BV)</li>
                  <li>• Turkish Lloyd</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-purple-600 mb-2">Quality Standards</h3>
                <ul className="text-xs space-y-1 text-gray-700">
                  <li>• ISO 9001:2015 Quality Management</li>
                  <li>• ISO 14001:2015 Environmental Management</li>
                  <li>• CE Marking Compliance</li>
                  <li>• MED (Marine Equipment Directive)</li>
                </ul>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="font-bold text-orange-600 mb-2">Testing Standards</h3>
                <ul className="text-xs space-y-1 text-gray-700">
                  <li>• EN 1364-1 Fire Resistance Tests</li>
                  <li>• ISO 834 Fire Resistance Elements</li>
                  <li>• ASTM E119 Fire Tests</li>
                  <li>• IEC 60092 Electrical Installations</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="w-1/2 bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-white p-4 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-green-600 font-bold text-lg">IMO</span>
                </div>
                <p className="text-xs font-semibold">IMO Certified</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold text-lg">CE</span>
                </div>
                <p className="text-xs font-semibold">CE Marking</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-purple-600 font-bold text-lg">ISO</span>
                </div>
                <p className="text-xs font-semibold">ISO 9001:2015</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-orange-600 font-bold text-lg">MED</span>
                </div>
                <p className="text-xs font-semibold">MED Approved</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const nextPage = () => {
    if (currentPage < catalogPages.length - 1) {
      setIsFlipping(true)
      playPageFlipSound()
      setTimeout(() => {
        setCurrentPage(currentPage + 1)
        setIsFlipping(false)
      }, 300)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setIsFlipping(true)
      playPageFlipSound()
      setTimeout(() => {
        setCurrentPage(currentPage - 1)
        setIsFlipping(false)
      }, 300)
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-xl text-white">Katalog yükleniyor...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-30">
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg"
          title="Ana Sayfaya Dön"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Geri</span>
        </Link>
      </div>

      <div className="absolute top-0 left-0 right-0 z-30 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="flex justify-end items-center px-6 py-4">
          <div className="flex items-center space-x-4">
            <span className="text-white/80 font-medium">Online Katalog</span>
            <Link
              href="/"
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors"
              title="Katalogu Kapat"
            >
              <X size={20} />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6 pt-20">
        <div className="max-w-7xl w-full">
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
            <div
              className={`h-[700px] transition-all duration-300 ${
                isFlipping ? "transform scale-95 opacity-80" : "transform scale-100 opacity-100"
              }`}
            >
              {catalogPages[currentPage]?.content}
            </div>

            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-110 disabled:cursor-not-allowed z-20"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={nextPage}
              disabled={currentPage === catalogPages.length - 1}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-110 disabled:cursor-not-allowed z-20"
            >
              <ChevronRight size={28} />
            </button>

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-8 py-3 rounded-full text-base font-medium shadow-lg backdrop-blur-sm">
              {currentPage + 1} / {catalogPages.length}
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-3">
            {catalogPages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentPage(index)
                  playPageFlipSound()
                }}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentPage
                    ? "bg-blue-500 scale-125 shadow-lg ring-2 ring-blue-300"
                    : "bg-gray-400 hover:bg-gray-300 hover:scale-110"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
