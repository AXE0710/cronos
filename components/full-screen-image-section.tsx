'use client'

import { useEffect, useState, useRef } from 'react'

export default function FullScreenImageSection() {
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

  const parallaxOffset = (scrollY - sectionOffset) * 0.4

  return (
    <section ref={sectionRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <img
          src="/elegant-dress-watch.jpg?height=1080&width=1920&query=elegant luxury watch"
          alt="Featured Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div
        className="relative z-10 text-center text-white max-w-3xl mx-auto px-8"
        style={{ transform: `translateY(${-parallaxOffset * 0.2}px)` }}
      >
        <p className="text-sm font-light tracking-widest mb-6 uppercase">FEATURED TIMEPIECE</p>
        <h2 className="text-6xl sm:text-7xl lg:text-8xl font-light tracking-wider mb-6">
          CHRONOS ELITE
        </h2>
        <p className="text-lg text-white/80 font-light mb-8 leading-relaxed">
          Where precision engineering meets artistic vision. A masterpiece designed for those who appreciate the finer details of time itself.
        </p>
        <button className="px-10 py-4 bg-white text-black font-light tracking-wide hover:bg-white/90 transition-all duration-300">
          DISCOVER MORE
        </button>
      </div>
    </section>
  )
}
