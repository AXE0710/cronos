'use client'

import { useEffect, useState, useRef } from 'react'

interface GalleryImage {
  id: number
  src: string
  title: string
  description: string
  offset: number
}

export default function ParallexGallery() {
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

  const images: GalleryImage[] = [
    { id: 1, src: '/luxury-watch-classic-dial.jpg?height=800&width=600&query=luxury watch dial', title: 'PRECISION', description: 'Swiss-crafted perfection', offset: 0 },
    { id: 2, src: '/wrist-watch-leather-strap.jpg?height=800&width=600&query=luxury watch leather', title: 'HERITAGE', description: 'Timeless design', offset: 100 },
    { id: 3, src: '/watch-close-up-metal.jpg?height=800&width=600&query=luxury watch metal', title: 'CRAFTSMANSHIP', description: 'Meticulous detail', offset: -100 },
    { id: 4, src: '/luxury-chronograph-watch.jpg?height=800&width=600&query=luxury chronograph', title: 'INNOVATION', description: 'Modern technology', offset: 150 },
  ]

  return (
    <section ref={sectionRef} className="relative py-20 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-6xl sm:text-7xl font-light tracking-wider text-white mb-20 text-center">
          COLLECTION HIGHLIGHTS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {images.map((img) => {
            const parallaxOffset = (scrollY - sectionOffset) * (img.offset / 100) * 0.3
            return (
              <div
                key={img.id}
                className="relative h-96 lg:h-full rounded-lg overflow-hidden group"
                style={{ transform: `translateY(${parallaxOffset}px)` }}
              >
                <img
                  src={img.src || "/placeholder.svg"}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-3xl font-light tracking-wider mb-2">{img.title}</h3>
                  <p className="text-white/70 font-light">{img.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
