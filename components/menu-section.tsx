"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"
import { Plus, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

const menuCategories = ["All", "Burger", "Desserts", "Hot Dog", "Italian", "Mexican"]

const staticMenuItems = [
  {
    id: 1,
    name: "Ocean Bounty",
    price: 149.0,
    description: "Dive into the ocean's riches with Ocean Bounty! This premium seafood select",
    image: "/premium-seafood-platter-ocean-bounty.jpg",
    category: "seafood",
  },
  {
    id: 2,
    name: "Mexican Tacos Pastor",
    price: 3.0,
    description: "Authentic Mexican Tacos Pastor with marinated pork, pineapple, and onions.",
    image: "/authentic-mexican-tacos-pastor-with-pork.jpg",
    category: "mexican",
  },
  {
    id: 3,
    name: "Italian Spaghetti Carbonara",
    price: 12.0,
    description: "Italian Spaghetti Carbonara is a quintessential Roman delicacy, featuring a",
    image: "/creamy-spaghetti-carbonara-italian-pasta.jpg",
    category: "italian",
  },
  {
    id: 4,
    name: "Red Velvet Cupcakes",
    price: 5.0,
    description: "Our Red Velvet Cupcakes are moist and velvety, topped with our signature cr",
    image: "/red-velvet-cupcakes-with-cream-frosting.jpg",
    category: "desserts",
  },
  {
    id: 5,
    name: "Mango Sorbet",
    price: 10.0,
    description: "Our Mango Sorbet is a tropical delight made from ripe, handpicked mangoes,",
    image: "/fresh-mango-sorbet-tropical-dessert.jpg",
    category: "desserts",
  },
  {
    id: 6,
    name: "Turkey Burger",
    price: 17.0,
    description: "A turkey burger is a delicious alternative to traditional beef burgers, mad",
    image: "/gourmet-turkey-burger-with-fresh-toppings.jpg",
    category: "burger",
  },
  {
    id: 7,
    name: "Pulled Pork Burger",
    price: 15.0,
    description: "Indulge in savory bliss with our Pulled Pork Burger! Succulent, slow-cooked",
    image: "/pulled-pork-burger-with-bbq-sauce.jpg",
    category: "burger",
  },
  {
    id: 8,
    name: "Mushroom Burger",
    price: 15.0,
    description: "A Mushroom Burger is a delectable culinary creation that features a juicy,",
    image: "/gourmet-mushroom-burger-vegetarian.jpg",
    category: "burger",
  },
]

interface MenuItem {
  id: number
  name: string
  price: number
  description: string
  image: string
  category: string
}

interface MenuSectionProps {
  onAddToCart: (item: any) => void
  cartItems: any[]
}

export function MenuSection({ onAddToCart, cartItems }: MenuSectionProps) {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])
  const [activeCategory, setActiveCategory] = useState(0)
  const [dynamicMenuItems, setDynamicMenuItems] = useState<MenuItem[]>([])
  const [isLoadingDynamic, setIsLoadingDynamic] = useState(false)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const allMenuItems = [...staticMenuItems, ...dynamicMenuItems]

  const fetchDynamicMenuItems = async () => {
    setIsLoadingDynamic(true)
    try {
     
      const response = await fetch("/api/menu-items")
      if (response.ok) {
        const dynamicItems: MenuItem[] = await response.json()
        setDynamicMenuItems(dynamicItems)
      } else {
        console.log("[v0] API endpoint not available yet - using static items only")
      }
    } catch (error) {
      console.log("[v0] Error fetching dynamic menu items:", error)
      
    } finally {
      setIsLoadingDynamic(false)
    }
  }

  useEffect(() => {
    fetchDynamicMenuItems()
  }, [])

  const filteredItems =
    activeCategory === 0
      ? allMenuItems
      : allMenuItems.filter((item) => {
          const selectedCategory = menuCategories[activeCategory].toLowerCase().replace(/\s+/g, " ")
          const itemCategory = item.category.toLowerCase().replace(/\s+/g, " ")

          
          if (selectedCategory === "hot dog" && itemCategory === "hot dog") return true
          if (selectedCategory === "desserts" && itemCategory === "desserts") return true
          if (selectedCategory === "burger" && itemCategory === "burger") return true
          if (selectedCategory === "italian" && itemCategory === "italian") return true
          if (selectedCategory === "mexican" && itemCategory === "mexican") return true

          return false
        })

  const getQuantityLimit = (category: string) => {
    switch (category.toLowerCase()) {
      case "burger":
        return 2
      case "desserts":
        return 5
      case "hot dog":
        return 1
      default:
        return Number.POSITIVE_INFINITY 
    }
  }

  const getCategoryTotalQuantity = (category: string) => {
    return cartItems
      .filter((cartItem) => {
        const menuItem = allMenuItems.find((item) => item.id === cartItem.id)
        return menuItem && menuItem.category.toLowerCase() === category.toLowerCase()
      })
      .reduce((total, cartItem) => total + cartItem.quantity, 0)
  }

  const canAddToCart = (item: any) => {
    const categoryTotal = getCategoryTotalQuantity(item.category)
    const limit = getQuantityLimit(item.category)
    return limit === Number.POSITIVE_INFINITY || categoryTotal < limit
  }

  useEffect(() => {
    setVisibleItems(new Array(filteredItems.length).fill(false))

   
    const timer = setTimeout(() => {
      setVisibleItems(new Array(filteredItems.length).fill(true))
    }, 100)

    return () => clearTimeout(timer)
  }, [activeCategory, filteredItems.length])

  useEffect(() => {
    const observers = filteredItems.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          setVisibleItems((prev) => {
            const newVisible = [...prev]
            newVisible[index] = entry.isIntersecting
            return newVisible
          })
        },
        {
          threshold: 0.1,
          rootMargin: "-50px 0px -50px 0px",
        },
      )
    })

    itemRefs.current.forEach((ref, index) => {
      if (ref && observers[index]) {
        observers[index].observe(ref)
      }
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [filteredItems])

  return (
    <section id="menu" className="py-20 relative overflow-hidden">
     
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-800/30 via-transparent to-gray-700/20 animate-gradient-shift"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-orange-400/10 to-transparent transform -skew-y-12 animate-shimmer"></div>
      </div>

      <div className="absolute inset-0 opacity-8">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gray-300/20 to-transparent transform -skew-y-12 animate-shimmer"></div>
      </div>

      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-orange-600/10 to-yellow-600/10 rounded-full blur-2xl animate-subtle-float"></div>
      <div
        className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-br from-orange-500/8 to-yellow-500/8 rounded-full blur-3xl animate-subtle-float"
        style={{ animationDelay: "3s" }}
      ></div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float ${
              i % 2 === 0 ? "w-1 h-1 bg-gray-400/30" : "w-0.5 h-0.5 bg-gray-300/25"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-600/8 via-transparent to-gray-600/8 animate-gradient-shift"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12">
            {menuCategories.map((category, index) => (
              <Button
                key={index}
                variant={index === activeCategory ? "default" : "outline"}
                onClick={() => setActiveCategory(index)}
                className={
                  index === activeCategory
                    ? "bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2"
                    : "border-gray-500 text-gray-300 bg-gray-800 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 hover:scale-105 transition-all duration-300 hover:border-gray-400 text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {isLoadingDynamic && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-gray-800 rounded-lg">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600 mr-2"></div>
              <span className="text-gray-300 text-sm">Loading additional menu items...</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={`${item.name}-${index}`}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`group hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-600 bg-gray-800 hover:-translate-y-2 hover:rotate-1 relative overflow-hidden ${
                visibleItems[index] ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
              }`}
              style={{ transitionDelay: `${(index % 4) * 100}ms` }}
            >
              <CardContent className="p-0 relative z-20">
                <div className="relative overflow-hidden rounded-t-lg">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 flex items-center justify-center pointer-events-none group-hover:pointer-events-auto">
                    <Button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        onAddToCart(item)
                      }}
                      disabled={!canAddToCart(item)}
                      className={`transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 pointer-events-auto text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 ${
                        canAddToCart(item)
                          ? "bg-orange-600 hover:bg-orange-700 text-white hover:shadow-lg hover:scale-105 border-0"
                          : "bg-gray-600 text-gray-400 cursor-not-allowed border-0"
                      }`}
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-yellow-600 group-hover:bg-clip-text transition-all duration-300">
                    {item.name}
                  </h3>
                  <p className="text-xl sm:text-2xl font-bold text-orange-600 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-700 group-hover:to-yellow-700 group-hover:bg-clip-text transition-all duration-300">
                    ${item.price.toFixed(2)}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm group-hover:text-gray-200 transition-colors duration-300 mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    {getCategoryTotalQuantity(item.category) > 0 &&
                      getQuantityLimit(item.category) !== Number.POSITIVE_INFINITY && (
                        <span className="text-xs text-gray-400">
                          {item.category}: {getCategoryTotalQuantity(item.category)}/{getQuantityLimit(item.category)}
                        </span>
                      )}
                  </div>

                  {!canAddToCart(item) &&
                    getCategoryTotalQuantity(item.category) > 0 &&
                    getQuantityLimit(item.category) !== Number.POSITIVE_INFINITY && (
                      <p className="text-xs text-red-400 mt-2">
                        Maximum {getQuantityLimit(item.category)} {item.category} items limit reached
                      </p>
                    )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

     
      <div className="mt-16 sm:mt-32 w-full">
        <div className="flex flex-col lg:flex-row items-stretch bg-gray-800 shadow-2xl overflow-hidden min-h-[400px] sm:min-h-[500px] w-full">
         
          <div className="flex-1 relative group opacity-0 animate-slide-in-left h-48 sm:h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-600/10 to-gray-500/10 group-hover:from-gray-600/20 group-hover:to-gray-500/20 transition-all duration-500"></div>
            <img
              src="/rustic-food-preparation-scene.jpg"
              alt="Rustic food preparation"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        
          <div className="flex-1 flex flex-col justify-center bg-gray-900 p-6 sm:p-8 lg:p-12 opacity-0 animate-fade-in-up">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-4 sm:mb-6 tracking-wider text-center opacity-0 animate-slide-up">
              HOUR OPENING
            </h2>

            <p
              className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 sm:mb-8 text-center opacity-0 animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              Indulge in culinary delights at our restaurant. Savor exquisite
              <br className="hidden sm:block" />
              flavors and impeccable service in a warm and inviting ambiance.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {[
                { day: "MONDAY", hours: "7:00 - 20:00" },
                { day: "TUESDAY", hours: "7:00 - 20:00" },
                { day: "WEDNESDAY", hours: "7:00 - 20:00" },
                { day: "THURSDAY", hours: "7:00 - 20:00" },
                { day: "FRIDAY", hours: "7:00 - 20:00" },
                { day: "SATURDAY", hours: "7:00 - 22:00" },
                { day: "SUNDAY", hours: "7:00 - 22:00" },
              ].map((schedule, index) => (
                <div
                  key={schedule.day}
                  className="flex items-center justify-between text-white opacity-0 animate-slide-in-right"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <span className="font-medium tracking-wide text-xs sm:text-sm md:text-base">{schedule.day}</span>
                  <div className="flex-1 mx-2 sm:mx-4 border-b border-dotted border-gray-600 relative">
                    <div className="absolute inset-0 border-b border-dotted border-orange-400/30 animate-pulse"></div>
                  </div>
                  <span className="font-bold text-orange-400 text-xs sm:text-sm md:text-base">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>

         
          <div className="flex-1 relative group opacity-0 animate-slide-in-right h-48 sm:h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-600/10 to-gray-500/10 group-hover:from-gray-600/20 group-hover:to-gray-500/20 transition-all duration-500"></div>
            <img
              src="/elegant-green-salad-bowl-garnished.jpg"
              alt="Elegant green salad bowl"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mt-16 sm:mt-32 text-center relative">
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="flex items-center justify-center mb-4 sm:mb-6 opacity-0 animate-fade-in">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-400 to-gray-300 max-w-16 sm:max-w-32"></div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-orange-600 mx-4 sm:mx-8 font-light italic tracking-wide">
                Our Chef
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-400 to-gray-300 max-w-16 sm:max-w-32"></div>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-wider leading-tight mb-8 sm:mb-16 opacity-0 animate-slide-up">
              CHEF EXTRAORDINAIRE
            </h3>

           
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-16">
              {[
                {
                  id: 1,
                  name: "JOHN DOE",
                  title: "Senior Chef",
                  description:
                    "A culinary virtuoso crafting exquisite dishes with passion, precision, and creativity, delighting taste buds and elevating dining experiences to unforgettable heights.",
                  image: "/chef-with-crossed-arms-traditional-white.jpg",
                  socialLinks: [
                    { name: "facebook", icon: Facebook },
                    { name: "twitter", icon: Twitter },
                    { name: "instagram", icon: Instagram },
                    { name: "linkedin", icon: Linkedin },
                  ],
                },
                {
                  id: 2,
                  name: "MARIA GARCIA",
                  title: "Pastry Chef",
                  description:
                    "Master of sweet creations, bringing artistry and innovation to every dessert, transforming simple ingredients into extraordinary culinary masterpieces.",
                  image: "/chef-holding-plates-of-gourmet-food.jpg",
                  socialLinks: [
                    { name: "facebook", icon: Facebook },
                    { name: "twitter", icon: Twitter },
                    { name: "instagram", icon: Instagram },
                    { name: "linkedin", icon: Linkedin },
                  ],
                },
                {
                  id: 3,
                  name: "DAVID CHEN",
                  title: "Executive Chef",
                  description:
                    "Culinary leader with decades of experience, orchestrating kitchen operations while maintaining the highest standards of taste and presentation.",
                  image: "/chef-making-ok-gesture-with-pasta-dish.jpg",
                  socialLinks: [
                    { name: "facebook", icon: Facebook },
                    { name: "twitter", icon: Twitter },
                    { name: "instagram", icon: Instagram },
                    { name: "linkedin", icon: Linkedin },
                  ],
                },
              ].map((chef, index) => (
                <div
                  key={chef.id}
                  className={`relative group cursor-pointer opacity-0 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                 
                  <div className="relative overflow-hidden rounded-lg shadow-lg aspect-[2/3]">
                    <img
                      src={chef.image || "/placeholder.svg"}
                      alt={chef.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                   
                    <div className="absolute inset-2 sm:inset-4 bg-gradient-to-br from-orange-400 to-yellow-500 opacity-0 group-hover:opacity-95 transition-all duration-500 flex flex-col justify-center items-center p-4 sm:p-6 text-center rounded-lg">
                      <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                        <h4 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 mb-1 sm:mb-2 tracking-wider">
                          {chef.name}
                        </h4>
                        <p className="text-sm sm:text-base lg:text-lg font-semibold text-gray-800 mb-2 sm:mb-4">
                          {chef.title}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-800 leading-relaxed mb-4 sm:mb-6 opacity-90 line-clamp-4">
                          {chef.description}
                        </p>

                       
                        <div className="flex justify-center space-x-3 sm:space-x-4">
                          {chef.socialLinks.map((social, socialIndex) => {
                            const IconComponent = social.icon
                            return (
                              <div
                                key={social.name}
                                className={`w-6 h-6 sm:w-8 sm:h-8 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors duration-300 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 cursor-pointer hover:scale-110`}
                                style={{
                                  transitionDelay: `${300 + socialIndex * 50}ms`,
                                  animationDelay: `${300 + socialIndex * 50}ms`,
                                }}
                              >
                                <IconComponent className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
