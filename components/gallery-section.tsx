'use client'

import { useEffect, useRef, useState } from 'react'

interface GalleryItem {
  id: number
  width: string
  height: string
  delay: string
  image: string
}

export default function GallerySection() {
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

  const galleryItems: GalleryItem[] = [
    { id: 1, width: 'w-48', height: 'h-64', delay: '0s', image: '/luxury-watch-classic-dial.jpg' },
    { id: 2, width: 'w-56', height: 'h-72', delay: '0.1s', image: '/wrist-watch-leather-strap.jpg' },
    { id: 3, width: 'w-40', height: 'h-56', delay: '0.2s', image: '/watch-close-up-metal.jpg' },
    { id: 4, width: 'w-52', height: 'h-64', delay: '0.3s', image: '/luxury-chronograph-watch.jpg' },
    { id: 5, width: 'w-48', height: 'h-60', delay: '0.4s', image: '/elegant-dress-watch.jpg' },
    { id: 6, width: 'w-56', height: 'h-80', delay: '0.5s', image: '/sports-watch-collection.jpg' },
  ]

  return (
    <section id="gallery" ref={sectionRef} className="py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl sm:text-6xl font-light tracking-wider text-foreground mb-16 text-center">
          GALLERY
        </h2>

        {/* Artistic Gallery Grid */}
        <div className="flex flex-wrap gap-6 justify-center items-center perspective">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`${item.width} ${item.height} rounded-sm overflow-hidden group cursor-pointer ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: isVisible ? item.delay : '0s' }}
            >
              <div className="relative w-full h-full overflow-hidden bg-card">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={`Gallery item ${item.id}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
