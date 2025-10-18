"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState("")
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
   
    console.log("Subscribing email:", email)
    setEmail("")
  }

  return (
    <footer ref={footerRef} className="relative bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/10 via-transparent to-yellow-900/5"></div>

      
      <div className="absolute inset-0 opacity-5">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-orange-400/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div
              className={`transition-all duration-1000 ease-out transform ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
              }`}
            >
              <div className="relative">
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">
                  Stay Updated
                </h3>
                <div className="absolute -bottom-1 left-0 w-16 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400 transform origin-left transition-all duration-700 delay-300"></div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">Subscribe for exclusive offers and updates</p>

              <form onSubmit={handleSubscribe} className="mb-8">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1 group">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full px-4 py-3 bg-gray-800/80 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-gray-800 transition-all duration-300 group-hover:border-gray-600"
                      required
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-400/0 via-orange-400/5 to-yellow-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/25"
                  >
                    Subscribe
                  </button>
                </div>
              </form>

              <div className="flex space-x-4">
                {[
                  { icon: Facebook, name: "Facebook" },
                  { icon: Instagram, name: "Instagram" },
                  { icon: Linkedin, name: "LinkedIn" },
                  { icon: Twitter, name: "Twitter" },
                ].map(({ icon: Icon, name }, index) => (
                  <a
                    key={name}
                    href="#"
                    className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-yellow-500 transform hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-orange-500/25 opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: `${800 + index * 100}ms` }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div
              className={`transition-all duration-1000 delay-200 ease-out transform ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
              }`}
            >
              <div className="relative">
                <h4 className="text-xl font-bold mb-6 text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">
                  Quick Links
                </h4>
                <div className="absolute -bottom-1 left-0 w-12 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400 transform origin-left transition-all duration-700 delay-500"></div>
              </div>

              <ul className="space-y-3">
                {[
                  { name: "Home", href: "#home" },
                  { name: "Menu", href: "#menu" },
                  { name: "About Us", href: "#about" },
                  { name: "Contact", href: "#contact" },
                ].map((link, index) => (
                  <li
                    key={link.name}
                    className={`opacity-0 animate-slide-in-right`}
                    style={{ animationDelay: `${600 + index * 100}ms` }}
                  >
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-orange-400 transition-all duration-300 relative group inline-block"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`transition-all duration-1000 delay-400 ease-out transform ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
              }`}
            >
              <div className="relative">
                <h4 className="text-xl font-bold mb-6 text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">
                  Contact Info
                </h4>
                <div className="absolute -bottom-1 left-0 w-12 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400 transform origin-left transition-all duration-700 delay-700"></div>
              </div>

              <div className="space-y-4 text-gray-300">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    value: "361 Avisco Green St, Los Angeles, CA 90251",
                    delay: 800,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+1 (526) 324-0981",
                    delay: 900,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "info@dishify.com",
                    delay: 1000,
                  },
                ].map((contact, index) => (
                  <div
                    key={contact.label}
                    className={`flex items-start space-x-3 opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: `${contact.delay}ms` }}
                  >
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-orange-400 mt-1 flex-shrink-0">
                      <contact.icon size={16} />
                    </div>
                    <div>
                      <p className="font-medium text-white mb-1">{contact.label}</p>
                      <p className="text-sm leading-relaxed">{contact.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`border-t border-gray-700/50 mt-12 pt-8 text-center transition-all duration-1000 delay-600 ease-out transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400">© 2025 Dishify. All Rights Reserved.</p>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
