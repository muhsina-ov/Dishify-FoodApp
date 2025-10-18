"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { Search, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, ShoppingCart, Menu, X } from "lucide-react"
import { SearchModal } from "./search-modal"
import { CartSidebar } from "./cart-sidebar"
import { CheckoutForm } from "./checkout-form"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category: string
}

interface HeroSectionProps {
  cartItems: CartItem[]
  onAddToCart: (item: any) => void
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
  onClearCart: () => void
}

export function HeroSection({ cartItems, onAddToCart, onUpdateQuantity, onRemoveItem, onClearCart }: HeroSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [nextImageIndex, setNextImageIndex] = useState(1)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const heroImages = [
    "/professional-chef-cooking-kitchen.jpg",
    "/elegant-restaurant-interior.jpg",
    "/fresh-ingredients-preparation.jpg",
    "/gourmet-dish-plating.jpg",
    "/cozy-dining-atmosphere.jpg",
  ]

  useEffect(() => {
    setIsVisible(true)

    const interval = setInterval(() => {
      setIsTransitioning(true)

      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
        setNextImageIndex((prev) => (prev + 1) % heroImages.length)

        setTimeout(() => {
          setIsTransitioning(false)
        }, 100)
      }, 1000) 
    }, 15000) 

    return () => clearInterval(interval)
  }, [])

  const handleProceedToCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const scrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log("[v0] Menu link clicked, attempting to scroll to menu section")
    const menuSection = document.getElementById("menu")
    console.log("[v0] Menu section found:", menuSection)
    if (menuSection) {
      console.log("[v0] Scrolling to menu section")
      const headerHeight = 120 
      const elementPosition = menuSection.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    } else {
      console.log("[v0] Menu section not found!")
    }
  }

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <section className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
        <div className="absolute top-0 left-0 right-0 z-30 bg-black/30 backdrop-blur-md border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 py-2 sm:py-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <div className="hidden sm:flex items-center space-x-3 group">
                <Phone className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="group-hover:text-orange-300 transition-colors duration-300">
                  Call us: (617) 623-2338
                </span>
              </div>
              <div className="flex sm:hidden items-center space-x-2 group">
                <Phone className="w-3 h-3 text-orange-400" />
                <span className="text-xs">(617) 623-2338</span>
              </div>
              <div className="flex items-center space-x-3 sm:space-x-5">
                <Facebook className="w-3 h-3 sm:w-4 sm:h-4 hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300 hover:rotate-12" />
                <Instagram className="w-3 h-3 sm:w-4 sm:h-4 hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300 hover:-rotate-12" />
                <Linkedin className="w-3 h-3 sm:w-4 sm:h-4 hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300 hover:rotate-12" />
                <Twitter className="w-3 h-3 sm:w-4 sm:h-4 hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300 hover:-rotate-12" />
              </div>
              <div className="hidden sm:flex items-center space-x-3 group">
                <Mail className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="group-hover:text-orange-300 transition-colors duration-300">
                  Mail us: info@dishify.com
                </span>
              </div>
              <div className="flex sm:hidden items-center space-x-2 group">
                <Mail className="w-3 h-3 text-orange-400" />
                <span className="text-xs">info@dishify.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-8 sm:top-12 left-0 right-0 z-30">
          <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-center justify-between">
              {/* Mobile Menu Button */}
              <div className="flex lg:hidden items-center space-x-4">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-white hover:text-orange-400 transition-colors duration-300"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
                <Search
                  className="w-5 h-5 text-white hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300"
                  onClick={() => setIsSearchOpen(true)}
                />
              </div>

              
              <div className="hidden lg:flex items-center space-x-10">
                <Search
                  className="w-6 h-6 text-white hover:text-orange-400 hover:scale-125 cursor-pointer transition-all duration-300 hover:rotate-90"
                  onClick={() => setIsSearchOpen(true)}
                />
                <nav className="flex items-center space-x-8">
                  <a
                    href="#"
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group"
                  >
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                  <a
                    href="#"
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group"
                  >
                    Pages
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                  <a
                    href="#menu"
                    onClick={scrollToMenu}
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group cursor-pointer"
                  >
                    Menus
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </nav>
              </div>

              
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-400 tracking-wider hover:scale-110 transition-all duration-300 cursor-pointer relative">
                <span className="drop-shadow-2xl">Dishify</span>
                <div className="absolute -bottom-1 sm:-bottom-2 left-1/2 transform -translate-x-1/2 w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
              </div>

             
              <div className="flex items-center space-x-3 sm:space-x-6 lg:space-x-8">
              
                <nav className="hidden lg:flex items-center space-x-8">
                  <a
                    href="#"
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group"
                  >
                    Shop
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                  <a
                    href="#"
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group"
                  >
                    Blogs
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                  <a
                    href="#"
                    className="relative text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg group"
                  >
                    Landing
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </nav>

                <div className="flex items-center space-x-3 sm:space-x-6">
                  <div className="relative group" onClick={() => setIsCartOpen(true)}>
                    <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-white hover:text-orange-400 cursor-pointer transition-all duration-300 hover:scale-125" />
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center font-bold group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      {totalCartItems}
                    </span>
                  </div>
                  <Button className="relative bg-gradient-to-r from-orange-500/90 to-orange-600/90 hover:from-orange-600 hover:to-orange-700 text-white px-3 py-2 sm:px-6 sm:py-2 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-orange-500/25 border border-orange-400/50 hover:border-orange-300 rounded-lg overflow-hidden group">
                    <span className="relative z-10 transition-all duration-300 group-hover:text-white">BOOK TABLE</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 via-orange-300/20 to-orange-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </div>
              </div>
            </div>

            {isMobileMenuOpen && (
              <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-white/10 animate-slide-down">
                <nav className="container mx-auto px-4 py-6 space-y-4">
                  <a
                    href="#"
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2 border-b border-gray-700/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </a>
                  <a
                    href="#"
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2 border-b border-gray-700/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Pages
                  </a>
                  <a
                    href="#menu"
                    onClick={(e) => {
                      scrollToMenu(e)
                      setIsMobileMenuOpen(false)
                    }}
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2 border-b border-gray-700/50 cursor-pointer"
                  >
                    Menus
                  </a>
                  <a
                    href="#"
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2 border-b border-gray-700/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Shop
                  </a>
                  <a
                    href="#"
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2 border-b border-gray-700/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Blogs
                  </a>
                  <a
                    href="#"
                    className="block text-white hover:text-orange-400 transition-all duration-300 font-semibold text-lg py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Landing
                  </a>
                </nav>
              </div>
            )}
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
         
          <div
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-in-out ${
              isTransitioning ? "-translate-x-full" : "translate-x-0"
            }`}
            style={{
              backgroundImage: `url('${heroImages[currentImageIndex]}')`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

         
          <div
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-in-out ${
              isTransitioning ? "translate-x-0" : "translate-x-full"
            }`}
            style={{
              backgroundImage: `url('${heroImages[nextImageIndex]}')`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen pt-32 sm:pt-40">
          <div className="text-center max-w-4xl mx-auto px-4 sm:px-6">
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 text-white tracking-wide transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                textShadow: "3px 3px 12px rgba(0,0,0,0.9)",
              }}
            >
              A JOURNEY THROUGH FLAVOR
            </h1>

            <p
              className={`text-base sm:text-lg md:text-xl mb-8 sm:mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
              }}
            >
              A culinary journey that transcends taste, inviting patrons to savor not just flavors, but narratives woven
              into each dish.
            </p>

            <div
              className={`transition-all duration-1000 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Button
                size="lg"
                className="bg-transparent border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white px-6 py-3 sm:px-10 sm:py-3 text-base sm:text-lg font-bold tracking-wider transition-all duration-300 hover:scale-105"
              >
                ORDER NOW
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />
      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={onClearCart}
      />
    </>
  )
}
