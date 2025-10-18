"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  {
    name: "Ocean Bounty",
    price: "$149.00",
    description: "Dive into the ocean's riches with Ocean Bounty! This premium seafood select",
    image: "/premium-seafood-platter-ocean-bounty.jpg",
    category: "seafood",
  },
  {
    name: "Mexican Tacos Pastor",
    price: "$3.00",
    description: "Authentic Mexican Tacos Pastor with marinated pork, pineapple, and onions.",
    image: "/authentic-mexican-tacos-pastor-with-pork.jpg",
    category: "mexican",
  },
  {
    name: "Italian Spaghetti Carbonara",
    price: "$12.00",
    description: "Italian Spaghetti Carbonara is a quintessential Roman delicacy, featuring a",
    image: "/creamy-spaghetti-carbonara-italian-pasta.jpg",
    category: "italian",
  },
  {
    name: "Red Velvet Cupcakes",
    price: "$5.00",
    description: "Our Red Velvet Cupcakes are moist and velvety, topped with our signature cr",
    image: "/red-velvet-cupcakes-with-cream-frosting.jpg",
    category: "desserts",
  },
  {
    name: "Turkey Burger",
    price: "$17.00",
    description: "A turkey burger is a delicious alternative to traditional beef burgers, mad",
    image: "/gourmet-turkey-burger-with-fresh-toppings.jpg",
    category: "burger",
  },
  {
    name: "Pulled Pork Burger",
    price: "$15.00",
    description: "Indulge in savory bliss with our Pulled Pork Burger! Succulent, slow-cooked",
    image: "/pulled-pork-burger-with-bbq-sauce.jpg",
    category: "burger",
  },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredItems, setFilteredItems] = useState(menuItems)

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredItems(menuItems)
    } else {
      const filtered = menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      setFilteredItems(filtered)
    }
  }, [searchQuery])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-orange-600">
            <Search className="w-6 h-6" />
            Search Menu
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search for dishes, categories, or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg border-2 border-orange-200 focus:border-orange-400 rounded-xl"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto space-y-3">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-lg font-bold text-orange-600">{item.price}</span>
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full capitalize">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No items found matching "{searchQuery}"</p>
                <p className="text-gray-400 text-sm">Try searching for different keywords</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
