'use client'

import { useState, useEffect } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-primary/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Name */}
        <div className={`text-2xl sm:text-3xl font-light tracking-widest transition-colors duration-300 ${
          isScrolled ? 'text-foreground' : 'text-white'
        }`}>
          CHRONOS
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#gallery" className={`text-sm font-light transition-colors ${
            isScrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/70 hover:text-white'
          }`}>
            GALLERY
          </a>
          <a href="#collections" className={`text-sm font-light transition-colors ${
            isScrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/70 hover:text-white'
          }`}>
            COLLECTIONS
          </a>
          <a href="#about" className={`text-sm font-light transition-colors ${
            isScrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/70 hover:text-white'
          }`}>
            ABOUT
          </a>
          <a href="#contact" className={`text-sm font-light transition-colors ${
            isScrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/70 hover:text-white'
          }`}>
            CONTACT
          </a>
        </nav>

        {/* CTA Button */}
        <button className={`px-6 py-2 text-xs font-light tracking-wide transition-all duration-300 ${
          isScrolled 
            ? 'border border-primary text-primary hover:bg-primary hover:text-primary-foreground'
            : 'border border-white text-white hover:bg-white hover:text-black'
        }`}>
          SHOP
        </button>
      </div>
    </header>
  )
}
