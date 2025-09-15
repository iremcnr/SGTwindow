import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative h-screen bg-black overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-white">
            <h1 className="text-5xl lg:text-7xl font-light leading-tight mb-8">
              <span className="block">SIDE SCUTTLES &</span>
              <span className="block">SHIP WINDOWS</span>
              <span className="block text-6xl lg:text-8xl font-bold mt-4">GLASS</span>
              <span className="block text-6xl lg:text-8xl font-bold">SOLUTIONS.</span>
            </h1>

            <Link href="/products">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                All Solutions
              </button>
            </Link>
          </div>

          {/* Right side - Marine window visual */}
          <div className="relative flex justify-center items-center">
            <div className="relative animate-pulse">
              {/* Outer ring */}
              <div className="w-80 h-80 rounded-full border-4 border-gray-400 flex items-center justify-center relative">
                {/* Inner window */}
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center relative overflow-hidden">
                  {/* Glass effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-full"></div>

                  <div className="relative z-10 text-center">
                    <img
                      src="/sgt-logo-official.png"
                      alt="SGT Logo"
                      className="w-20 h-20 mx-auto mb-2 object-contain"
                    />
                    <div className="text-blue-500 font-bold text-sm">SHIP WINDOWS</div>
                    <div className="text-blue-500 font-bold text-xs">GLASS TECH</div>
                  </div>
                </div>

                {/* Window handles */}
                <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-8 h-12 bg-yellow-600 rounded"></div>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-12 bg-yellow-600 rounded"></div>
              </div>

              {/* Top scuttle */}
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-gray-400 rounded-full border-4 border-gray-500"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
      <div className="absolute bottom-32 right-32 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-white rounded-full animate-ping delay-1000"></div>
    </section>
  )
}
