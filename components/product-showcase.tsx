'use client'

import { useEffect, useRef, useState } from 'react'

interface Product {
  id: number
  name: string
  description: string
  price: string
  image: string
  features: string[]
}

export default function ProductShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeProduct, setActiveProduct] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const products: Product[] = [
    {
      id: 1,
      name: 'CHRONOS ELITE',
      description: 'Precision engineering meets avant-garde design',
      price: '$2,499',
      image: '/luxury-chronograph-elite-watch.jpg',
      features: ['Swiss Movement', 'Sapphire Crystal', 'Water Resistant 300m', 'Titanium Case'],
    },
    {
      id: 2,
      name: 'CHRONOS VINTAGE',
      description: 'Timeless aesthetic with modern reliability',
      price: '$1,899',
      image: '/vintage-inspired-luxury-watch.jpg',
      features: ['Classic Design', 'Leather Strap', 'Water Resistant 50m', 'Automatic Movement'],
    },
    {
      id: 3,
      name: 'CHRONOS SPORT',
      description: 'Built for adventure and endurance',
      price: '$2,199',
      image: '/sports-chronograph-watch.jpg',
      features: ['Robust Build', 'Rubber Strap', 'Water Resistant 500m', 'Quartz Precision'],
    },
  ]

  return (
    <section id="products" ref={sectionRef} className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl sm:text-6xl font-light tracking-wider text-foreground mb-20 text-center">
          FEATURED TIMEPIECES
        </h2>

        {/* Product Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group cursor-pointer ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
              style={{ animationDelay: isVisible ? `${index * 0.15}s` : '0s' }}
              onClick={() => setActiveProduct(index)}
            >
              <div className="relative overflow-hidden rounded-sm bg-background border border-primary/20 group-hover:border-primary/60 transition-all duration-300 h-80">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-light tracking-wide text-foreground">{product.name}</h3>
                  <p className="text-primary font-light">{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Product Details */}
        <div className="border-t border-primary/20 pt-12">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="h-96 rounded-sm overflow-hidden">
              <img
                src={products[activeProduct].image || "/placeholder.svg"}
                alt={products[activeProduct].name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-5xl font-light tracking-wider text-foreground mb-3">
                  {products[activeProduct].name}
                </h3>
                <p className="text-xl text-primary font-light">{products[activeProduct].price}</p>
              </div>
              <p className="text-foreground/70 font-light text-lg leading-relaxed">
                {products[activeProduct].description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {products[activeProduct].features.map((feature, idx) => (
                  <div key={idx} className="text-sm font-light text-foreground/60">
                    ✓ {feature}
                  </div>
                ))}
              </div>
              <button className="w-full py-3 bg-primary text-primary-foreground font-light tracking-wide hover:bg-primary/90 transition-all duration-300 mt-8">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
