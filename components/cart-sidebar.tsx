"use client"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category: string
}

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
  onProceedToCheckout: () => void
}

export function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartSidebarProps) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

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

  const canIncreaseQuantity = (item: CartItem) => {
    return item.quantity < getQuantityLimit(item.category)
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle className="flex items-center gap-2 text-xl font-semibold">
            <ShoppingCart className="w-5 h-5" />
            Your Cart ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {cartItems.length > 0 ? (
          <>
           
            <div className="flex-1 overflow-y-auto mt-6 pr-2">
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-14 h-14 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{item.name}</h3>
                          <p className="text-sm font-medium text-orange-600">${item.price.toFixed(2)}</p>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                className="w-7 h-7 p-0"
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                disabled={!canIncreaseQuantity(item)}
                                className="w-7 h-7 p-0"
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onRemoveItem(item.id)}
                              className="text-red-500 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="text-xs text-gray-500 mt-1">
                            Limit: {getQuantityLimit(item.category)} per order
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

           
            <div className="flex-shrink-0 border-t pt-4 mt-4 bg-white">
              <div className="flex justify-between items-center text-lg font-semibold mb-3">
                <span>Total:</span>
                <span className="text-orange-600">${totalPrice.toFixed(2)}</span>
              </div>
              <Button
                onClick={onProceedToCheckout}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-2 px-3 font-medium text-sm rounded-md shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] border-0 relative overflow-hidden group"
              >
                <span className="relative z-10">Place Order</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <ShoppingCart className="w-20 h-20 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">Your cart is empty</h3>
            <p className="text-gray-400 mb-4">Add some delicious items to get started!</p>
            <Button onClick={onClose} className="bg-orange-600 hover:bg-orange-700 text-white transition-colors">
              Continue Shopping
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
