"use client"

import { useEffect, useRef, useState } from "react"

export function ArtOfEatingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: "-50px 0px -50px 0px", 
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 transition-transform duration-1000"
        style={{
          backgroundImage: `url('/dark-culinary-background-with-spices.jpg')`,
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-orange-900/20 to-yellow-900/30"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>

      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-full blur-2xl animate-pulse"></div>
      <div
        className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-br from-yellow-500/15 to-orange-500/15 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p
              className={`text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text font-medium mb-2 italic text-lg transition-all duration-800 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              The Art Of Eating
            </p>
            <h2
              className={`text-4xl md:text-5xl font-bold mb-6 leading-tight bg-gradient-to-r from-white via-orange-100 to-yellow-100 bg-clip-text text-transparent transition-all duration-800 delay-200 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              A CELEBRATION OF TASTE
            </h2>
            <p
              className={`text-gray-300 text-lg leading-relaxed mb-8 transition-all duration-800 delay-400 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              A culinary journey that transcends taste, inviting patrons to savor not just flavors, but narratives woven
              into each dish. From the heritage of ingredients to the passion of chefs, every element unfolds a tale,
              creating an immersive dining experience that delights both palate and imagination.
            </p>
            <div
              className={`flex items-center gap-4 transition-all duration-800 delay-600 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text italic text-lg hover:from-orange-300 hover:to-yellow-300 transition-all duration-300 cursor-pointer">
                Simply Delicious
              </div>
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-300 ease-out ${
              isVisible ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-95 rotate-1"
            }`}
          >
            <div className="relative p-1 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 rounded-lg animate-shimmer">
              <img
                src="/gourmet-plated-dish-with-artistic-presentation.jpg"
                alt="Gourmet plated dish"
                className="w-full h-[500px] object-cover rounded-lg hover:scale-105 transition-transform duration-700 hover:shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-transparent to-transparent rounded-lg pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
