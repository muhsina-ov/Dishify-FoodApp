"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, ShoppingBag, User, Phone, Send } from "lucide-react"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category: string
}

interface CheckoutFormProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onClearCart: () => void
}

export function CheckoutForm({ isOpen, onClose, cartItems, onClearCart }: CheckoutFormProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return

    setIsSubmitting(true)

    const orderDetails = cartItems.map((item) => `${item.name} x${item.quantity}`).join(", ")

    const message = `New Order - Dishify

Customer: ${name}
Phone: ${phone}

Items: ${orderDetails}

Total: $${totalPrice.toFixed(2)}

${new Date().toLocaleString()}`

    const whatsappUrl = `https://web.whatsapp.com/send?phone=9745518253&text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    // Clear cart and close form
    setTimeout(() => {
      onClearCart()
      onClose()
      setName("")
      setPhone("")
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-checkout-fade-in">
      <Card className="w-full max-w-2xl bg-white shadow-2xl border-0 animate-checkout-slide-in overflow-hidden max-h-[90vh] flex flex-col">
        <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 animate-elegant-shimmer"></div>
          <div className="relative flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-white/20 rounded-full">
                <ShoppingBag className="w-3 h-3" />
              </div>
              <CardTitle className="font-sans text-sm font-medium tracking-normal">Confirm Your Order</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-4 bg-gradient-to-b from-gray-50 to-white flex-1 overflow-y-auto">
          <div className="space-y-4 mb-4">
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                <p className="font-sans font-semibold text-gray-800 text-sm">Order Summary</p>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0 animate-checkout-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <span className="text-gray-700 font-medium text-sm">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-800 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-orange-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-lg font-bold text-gray-800">Total:</span>
                  <span className="font-bold text-xl gradient-text-orange">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="name" className="text-gray-700 font-medium text-sm flex items-center gap-2">
                <User className="w-3 h-3 text-orange-500" />
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="h-10 border-2 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 focus:ring-2 transition-all duration-200 rounded-lg bg-white/80 backdrop-blur-sm font-normal text-sm placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="phone" className="text-gray-700 font-medium text-sm flex items-center gap-2">
                <Phone className="w-3 h-3 text-orange-500" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
                className="h-10 border-2 border-gray-200 focus:border-orange-400 focus:ring-orange-400/20 focus:ring-2 transition-all duration-200 rounded-lg bg-white/80 backdrop-blur-sm font-normal text-sm placeholder:text-gray-400"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-10 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden"
              disabled={isSubmitting || !name.trim() || !phone.trim()}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <div className="relative flex items-center justify-center gap-2">
                <Send className={`w-3 h-3 transition-transform duration-200 ${isSubmitting ? "animate-pulse" : ""}`} />
                {isSubmitting ? "Sending to WhatsApp..." : "Send Order via WhatsApp"}
              </div>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
