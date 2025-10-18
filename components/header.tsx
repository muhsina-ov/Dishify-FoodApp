"use client"

import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { useEffect, useState } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-background/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <h1
            className={`text-2xl font-bold text-primary font-[family-name:var(--font-playfair)] transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            Dishify
          </h1>
          <nav
            className={`hidden md:flex items-center space-x-6 transition-all duration-700 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            }`}
          >
            <a href="#home" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105">
              Home
            </a>
            <a href="#menu" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105">
              Menu
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105">
              About
            </a>
            <a
              href="#contact"
              className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
            >
              Contact
            </a>
          </nav>
        </div>

        <div
          className={`flex items-center space-x-4 transition-all duration-700 delay-300 ease-out ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
            <Phone className="h-4 w-4" />
            <span>(617) 623-2338</span>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
            Order Now
          </Button>
        </div>
      </div>
    </header>
  )
}
