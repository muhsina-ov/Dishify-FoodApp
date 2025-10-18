"use client"

import { useEffect, useRef } from "react"

export function TextMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const marquee = marqueeRef.current
    if (!marquee) return

   
    const scrollWidth = marquee.scrollWidth
    const clientWidth = marquee.clientWidth

    marquee.style.setProperty("--scroll-width", `${scrollWidth}px`)
    marquee.style.setProperty("--client-width", `${clientWidth}px`)
  }, [])

  const marqueeText = [
    "ORGANIC",
    "HEALTHY",
    "ETHNIC",
    "ORGANIC",
    "HEALTHY",
    "ETHNIC",
    "ORGANIC",
    "HEALTHY",
    "ETHNIC",
    "ORGANIC",
    "HEALTHY",
    "ETHNIC",
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-8">
    
      <div className="absolute inset-0 bg-gradient-to-r from-gray-800/50 via-transparent to-gray-800/50 animate-gradient-shift"></div>

     
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gray-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

     
      <div className="relative z-10">
        <div ref={marqueeRef} className="flex whitespace-nowrap animate-marquee-scroll">
         
          <div className="flex items-center space-x-8 px-8">
            {marqueeText.map((text, index) => (
              <div key={`first-${index}`} className="flex items-center space-x-8">
                <span className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-400/60 tracking-[0.2em] hover:text-gray-300/80 transition-colors duration-500">
                  {text}
                </span>
                <span className="text-2xl md:text-3xl lg:text-4xl text-gray-500/50">★</span>
              </div>
            ))}
          </div>

         
          <div className="flex items-center space-x-8 px-8">
            {marqueeText.map((text, index) => (
              <div key={`second-${index}`} className="flex items-center space-x-8">
                <span className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-400/60 tracking-[0.2em] hover:text-gray-300/80 transition-colors duration-500">
                  {text}
                </span>
                <span className="text-2xl md:text-3xl lg:text-4xl text-gray-500/50">★</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-gray-900 to-transparent z-20 pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-gray-900 to-transparent z-20 pointer-events-none"></div>
    </section>
  )
}
