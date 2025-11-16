'use client'

import { useEffect, useRef, useState } from 'react'

interface Collection {
  name: string
  image: string
  description: string
}

export default function CollectionsSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  const collections: Collection[] = [
    {
      name: 'CLASSIC',
      image: '/classic-luxury-watch.jpg',
      description: 'Heritage meets modernity',
    },
    {
      name: 'CONTEMPORARY',
      image: '/modern-minimalist-watch.jpg',
      description: 'Bold and innovative designs',
    },
    {
      name: 'LIMITED EDITION',
      image: '/exclusive-limited-edition-watch.jpg',
      description: 'Exclusively crafted masterpieces',
    },
  ]

  return (
    <section id="collections" ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl sm:text-6xl font-light tracking-wider text-foreground mb-16 text-center">
          OUR COLLECTIONS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div
              key={collection.name}
              className={`group cursor-pointer ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}
              style={{ animationDelay: isVisible ? `${index * 0.15}s` : '0s' }}
            >
              <div className="relative h-80 rounded-sm overflow-hidden">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6">
                  <h3 className="text-3xl font-light tracking-wide text-foreground">{collection.name}</h3>
                  <p className="text-primary font-light text-sm mt-2">{collection.description}</p>
                  <button className="mt-4 px-6 py-2 border border-primary text-primary text-xs font-light tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
