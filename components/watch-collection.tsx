'use client'

import { useEffect, useState, useRef } from 'react'

interface WatchCollectionProps {
  title: string
  subtitle: string
  image: string
  watchNames: string[]
  parallaxOffset?: number
  reversed?: boolean
}

export default function WatchCollection({
  title,
  subtitle,
  image,
  watchNames,
  parallaxOffset = 0.3,
  reversed = false,
}: WatchCollectionProps) {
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

  const parallaxY = (scrollY - sectionOffset) * parallaxOffset

  return (
    <section ref={sectionRef} className="relative py-48 bg-black overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${reversed ? 'lg:grid-flow-dense' : ''}`}>
          {/* Image with Parallax - Left or Right */}
          <div className={`relative h-[600px] sm:h-[700px] lg:h-[800px] overflow-hidden rounded-2xl shadow-2xl ${reversed ? 'lg:col-start-2' : ''}`}>
            <div
              style={{ transform: `translateY(${parallaxY}px)` }}
              className="w-full h-full"
            >
              <img
                src={image || "/placeholder.svg"}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          {/* Content - Right or Left */}
          <div className={reversed ? 'lg:col-start-1' : ''}>
            <div className="space-y-12">
              {/* Title Section */}
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.15em] text-gold">Collection</p>
                <h2 className="text-6xl sm:text-7xl font-light tracking-wider text-white">
                  {title}
                </h2>
                <p className="text-2xl text-white/70 font-light tracking-wide">
                  {subtitle}
                </p>
              </div>

              {/* Watch Names */}
              <div className="space-y-6">
                <h3 className="text-lg uppercase tracking-widest text-white/80 font-light">Watches</h3>
                <div className="space-y-6">
                  {watchNames.map((name, idx) => (
                    <div key={idx} className="group cursor-pointer">
                      <p className="text-3xl text-white font-light tracking-wide hover:text-gold transition-colors duration-300">
                        {name}
                      </p>
                      <div className="w-16 h-0.5 bg-gradient-to-r from-gold to-transparent mt-3 group-hover:w-24 transition-all duration-300" />
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <button className="mt-8 py-4 px-8 border-2 border-gold text-gold uppercase tracking-widest font-light hover:bg-gold hover:text-black transition-all duration-300 rounded-lg text-lg">
                Explore
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
