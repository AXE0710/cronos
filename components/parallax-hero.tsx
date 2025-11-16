'use client'

import { useEffect, useState } from 'react'

export default function ParallaxHero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background parallax image - slower movement */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img
          src="/luxury-gold-watch-hero-elegant.jpg"
          alt="Hero Watch"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Text overlay - medium parallax for depth */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center z-10"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light tracking-widest text-white mb-6 text-center text-balance">
          CHRONOS
        </h1>
        <p className="text-lg text-white/80 font-light text-center max-w-2xl mb-8">
          TIMELESS ELEGANCE IN MOTION
        </p>
        <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/50 text-white font-light tracking-wide hover:bg-white/20 transition-all duration-300">
          EXPLORE COLLECTION
        </button>
      </div>
    </section>
  )
}
