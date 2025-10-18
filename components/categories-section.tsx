"use client"

import { useEffect, useRef, useState } from "react"

const categories = [
  {
    name: "SHAWARMA",
    description:
      "A tantalizing Middle Eastern dish featuring succulent slices of seasoned meat layered on a rotating spit, then slow-roasted.",
    products: "1 Product",
    image: "/delicious-shawarma-with-meat-and-vegetables.jpg",
  },
  {
    name: "SEA FOOD",
    description:
      "A tantalizing Middle Eastern dish featuring succulent slices of seasoned meat layered on a rotating spit, then slow-roasted.",
    products: "7 Product",
    image: "/fresh-seafood-platter-with-fish-and-shellfish.jpg",
  },
  {
    name: "PIZZA",
    description:
      "A delectable Italian dish consisting of crust topped with tangy tomato sauce, gooey melted cheese, and an array of savory toppings.",
    products: "8 Product",
    image: "/artisanal-pizza-with-fresh-toppings.jpg",
  },
  {
    name: "MEXICAN",
    description:
      "A tantalizing Middle Eastern dish featuring succulent slices of seasoned meat layered on a rotating spit, then slow-roasted.",
    products: "6 Product",
    image: "/authentic-mexican-tacos-and-dishes.jpg",
  },
]

export function CategoriesSection() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(categories.length).fill(false))
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = categories.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          setVisibleItems((prev) => {
            const newVisible = [...prev]
            newVisible[index] = entry.isIntersecting
            return newVisible
          })
        },
        {
          threshold: 0.2,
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
  }, [])

  return (
    <section className="py-20 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-800/40 via-transparent to-gray-700/60 animate-gradient-shift"></div>
      <div
        className="absolute inset-0 bg-gradient-to-bl from-transparent via-gray-600/10 to-gray-900/30 animate-gradient-shift"
        style={{ animationDelay: "2s" }}
      ></div>

     
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-gray-600/30 to-transparent rounded-full blur-3xl animate-subtle-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-gray-500/20 to-transparent rounded-full blur-3xl animate-subtle-float"
          style={{ animationDelay: "3s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-transparent via-gray-400/10 to-transparent rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float ${
              i % 4 === 0
                ? "w-2 h-2 bg-gray-400/30"
                : i % 4 === 1
                  ? "w-1 h-1 bg-gray-300/40"
                  : i % 4 === 2
                    ? "w-1.5 h-1.5 bg-gray-500/25"
                    : "w-0.5 h-0.5 bg-gray-600/35"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 8}s`,
            }}
          ></div>
        ))}
      </div>

      
      <div className="absolute inset-0 opacity-8">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/15 to-transparent animate-shimmer"></div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-400/10 to-transparent animate-shimmer"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-gray-500/8 to-transparent animate-shimmer"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`text-center group cursor-pointer transition-all duration-700 ease-out transform hover:scale-105 hover:-translate-y-2 ${
                visibleItems[index] ? "opacity-100 translate-y-0 rotate-0" : "opacity-0 translate-y-12 rotate-3"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative p-4 sm:p-6 rounded-2xl bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 group-hover:bg-gradient-to-br group-hover:from-gray-700/90 group-hover:to-gray-800/90 group-hover:border-gray-500/70 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gray-900/50 animate-gentle-float">
                <div className="relative mb-4 sm:mb-6">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 mx-auto rounded-full overflow-hidden border-4 border-gray-600/70 group-hover:border-gray-500/90 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gray-700/30 animate-float relative group-hover:animate-gentle-bounce">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 relative z-0 group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-r from-gray-500/60 to-gray-400/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-300"></div>
                  <div
                    className="absolute -top-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 bg-gray-400/60 rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-bounce transition-all duration-500"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="absolute -bottom-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500/40 rounded-full opacity-0 group-hover:opacity-40 group-hover:animate-pulse transition-all duration-500"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-gray-200 transition-all duration-300 group-hover:transform group-hover:scale-110 group-hover:animate-gentle-pulse">
                  {category.name}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mb-2 sm:mb-3 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 line-clamp-3">
                  {category.description}
                </p>
                <p className="text-orange-500 font-medium text-xs sm:text-sm group-hover:text-orange-400 transition-colors duration-300 group-hover:font-bold group-hover:animate-gentle-pulse">
                  {category.products}
                </p>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-700/10 to-gray-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-gentle-shimmer"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
