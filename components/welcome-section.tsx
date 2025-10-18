"use client"

import { useEffect, useRef, useState } from "react"

export function WelcomeSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: "-100px 0px -100px 0px", 
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
     
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 animate-gradient-shift"></div>

     
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-gray-600/20 to-gray-500/20 rounded-full blur-3xl animate-subtle-float"></div>
      <div
        className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-gray-500/15 to-gray-600/15 rounded-full blur-3xl animate-subtle-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-br from-gray-700/10 to-gray-600/10 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

     
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-400/20 to-transparent animate-shimmer"></div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-300/10 to-transparent animate-shimmer"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

     
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gray-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div
            className={`flex items-center justify-center mb-6 transition-all duration-800 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-400 max-w-32"></div>
            <h1 className="font-playfair text-5xl md:text-6xl text-orange-500 mx-8 italic font-light">Welcome</h1>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-400 max-w-32"></div>
          </div>

          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wider leading-tight transition-all duration-800 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            WHERE EVERY BITE
            <br />
            TELLS A STORY
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3
              className={`text-2xl md:text-3xl text-white font-bold uppercase tracking-wide mb-6 transition-all duration-800 delay-400 ease-out ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              EXPLORING THE WORLD OF
              <br />
              GASTRONOMY
            </h3>
            <p
              className={`text-gray-300 text-lg leading-relaxed mb-8 transition-all duration-800 delay-500 ease-out ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              A culinary journey that transcends taste, inviting patrons to savor not just flavors, but narratives woven
              into each dish. From the heritage of ingredients to the passion of chefs, every element unfolds a tale,
              creating an immersive dining experience that delights both palate and imagination.
            </p>
            <div
              className={`transition-all duration-800 delay-600 ease-out ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="relative group cursor-pointer inline-block">
              
                <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-800 to-black rounded-lg blur-sm opacity-75 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-lg transform group-hover:scale-105 transition-all duration-300"></div>

                
                <div className="absolute -top-2 -left-2 w-1 h-1 bg-white rounded-full opacity-60 animate-ping group-hover:animate-bounce"></div>
                <div
                  className="absolute -top-1 right-4 w-1 h-1 bg-gray-300 rounded-full opacity-60 animate-ping group-hover:animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute bottom-2 -left-1 w-1 h-1 bg-white rounded-full opacity-60 animate-ping group-hover:animate-bounce"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div
                  className="absolute -bottom-2 right-2 w-1 h-1 bg-gray-300 rounded-full opacity-60 animate-ping group-hover:animate-bounce"
                  style={{ animationDelay: "1.5s" }}
                ></div>

                
                <button className="relative px-12 py-4 bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white font-bold text-lg tracking-wider uppercase rounded-lg border border-gray-700 group-hover:border-white/30 transition-all duration-500 overflow-hidden">
                 
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>

                 
                  <span className="relative z-10 group-hover:text-shadow-glow transition-all duration-300">
                    CONTACT NOW
                  </span>

                 
                  <div className="absolute top-0 left-0 w-0 h-0.5 bg-gradient-to-r from-white to-gray-300 group-hover:w-full transition-all duration-500"></div>
                  <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-white to-gray-300 group-hover:w-full transition-all duration-500 delay-200"></div>
                  <div className="absolute top-0 left-0 w-0.5 h-0 bg-gradient-to-b from-white to-gray-300 group-hover:h-full transition-all duration-500 delay-100"></div>
                  <div className="absolute bottom-0 right-0 w-0.5 h-0 bg-gradient-to-t from-white to-gray-300 group-hover:h-full transition-all duration-500 delay-300"></div>
                </button>
              </div>
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-300 ease-out ${
              isVisible ? "opacity-100 translate-x-0 rotate-0" : "opacity-0 translate-x-8 rotate-2"
            }`}
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-gray-600 via-black to-gray-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-700 animate-pulse"></div>

              <div
                className="absolute -top-2 -left-2 w-3 h-3 bg-gray-600 rounded-full animate-bounce opacity-70"
                style={{ animationDelay: "0s" }}
              ></div>
              <div
                className="absolute -top-1 right-4 w-2 h-2 bg-black rounded-full animate-bounce opacity-70"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="absolute bottom-2 -left-1 w-2 h-2 bg-gray-700 rounded-full animate-bounce opacity-70"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute -bottom-2 right-2 w-3 h-3 bg-gray-800 rounded-full animate-bounce opacity-70"
                style={{ animationDelay: "1.5s" }}
              ></div>

              <div className="relative p-1 bg-gradient-to-r from-gray-600 via-black to-gray-600 rounded-lg group-hover:from-gray-700 group-hover:via-gray-900 group-hover:to-gray-700 transition-all duration-500 animate-gradient-shift">
                <img
                  src="/delicious-gourmet-burger-with-fries.jpg"
                  alt="Delicious gourmet burger with crispy fries"
                  className="w-full h-[400px] object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-all duration-700 group-hover:scale-[1.05] group-hover:rotate-1 animate-subtle-float"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-lg pointer-events-none group-hover:from-black/10 transition-all duration-500"></div>

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/30 to-transparent rounded-lg opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-all duration-700"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
