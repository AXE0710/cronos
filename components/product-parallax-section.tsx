'use client'

import { useEffect, useState, useRef } from 'react'

export default function ProductParallaxSection() {
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [sectionOffset, setSectionOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (sectionRef.current) {
      setSectionOffset(sectionRef.current.offsetTop)
    }
  }, [])

  const products = [
    {
      name: 'CHRONOS ELITE',
      price: '$2,499',
      image: '/luxury-chronograph-elite-watch.jpg?height=800&width=600&query=luxury elite watch',
      description: 'Precision engineering meets avant-garde design',
    },
    {
      name: 'CHRONOS VINTAGE',
      price: '$1,899',
      image: '/vintage-inspired-luxury-watch.jpg?height=800&width=600&query=vintage luxury watch',
      description: 'Timeless aesthetic with modern reliability',
    },
    {
      name: 'CHRONOS SPORT',
      price: '$2,199',
      image: '/sports-chronograph-watch.jpg?height=800&width=600&query=sports chronograph watch',
      description: 'Built for adventure and endurance',
    },
  ]

  return (
    <section ref={sectionRef} className="relative py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-6xl sm:text-7xl font-light tracking-wider text-foreground mb-20 text-center">
          OUR COLLECTIONS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => {
            const parallaxY = (scrollY - sectionOffset) * (0.2 + idx * 0.05)
            return (
              <div
                key={product.name}
                className="group cursor-pointer"
                style={{ transform: `translateY(${parallaxY}px)` }}
              >
                <div className="relative h-96 rounded-lg overflow-hidden bg-card border border-primary/20 group-hover:border-primary/60 transition-all duration-300">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-light tracking-wider mb-1">{product.name}</h3>
                    <p className="text-primary/80 font-light mb-2">{product.price}</p>
                    <p className="text-white/70 text-sm font-light">{product.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
