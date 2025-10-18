"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { WelcomeSection } from "@/components/welcome-section"
import { ArtOfEatingSection } from "@/components/art-of-eating-section"
import { CategoriesSection } from "@/components/categories-section"
import { MenuSection } from "@/components/menu-section"
import { Footer } from "@/components/footer"
import { TextMarquee } from "@/components/text-marquee"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category: string
}

export default function HomePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const getQuantityLimit = (category: string) => {
    switch (category.toLowerCase()) {
      case "burger":
        return 2
      case "desserts":
        return 5
      case "hot dog":
        return 1
      default:
        return 10
    }
  }

  const addToCart = (item: any) => {
    const existingItem = cartItems.find((cartItem) => cartItem.id === item.id)
    const limit = getQuantityLimit(item.category)

    if (existingItem) {
      if (existingItem.quantity < limit) {
        setCartItems((items) =>
          items.map((cartItem) =>
            cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
          ),
        )
      }
    } else {
      setCartItems((items) => [
        ...items,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          image: item.image,
          category: item.category,
        },
      ])
    }
  }

  const updateCartQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(id)
    } else {
      const item = cartItems.find((item) => item.id === id)
      if (item) {
        const limit = getQuantityLimit(item.category)
        const newQuantity = Math.min(quantity, limit)
        setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
      }
    }
  }

  const removeFromCart = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCartItems([])
  }

  return (
    <main className="min-h-screen">
      <HeroSection
        cartItems={cartItems}
        onAddToCart={addToCart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
      <WelcomeSection />
      <TextMarquee />
      <ArtOfEatingSection />
      <CategoriesSection />
      <MenuSection onAddToCart={addToCart} cartItems={cartItems} />
      <Footer />
    </main>
  )
}
