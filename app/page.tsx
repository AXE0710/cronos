'use client'

import Header from '@/components/header'
import ParallaxHero from '@/components/parallax-hero'
import WatchCollection from '@/components/watch-collection'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-black">
      <Header />
      <ParallaxHero />
      
      {/* Sport Watch Collection */}
      <WatchCollection
        title="SPORT SERIES"
        subtitle="BUILT FOR PERFORMANCE"
        image="/luxury-sport-watch-with-chronograph.jpg"
        watchNames={['Velocity Pro', 'Velocity Elite']}
        parallaxOffset={0.4}
      />

      {/* Luxury Classic Collection */}
      <WatchCollection
        title="CLASSIC LUXE"
        subtitle="TIMELESS ELEGANCE"
        image="/luxury-classic-dress-watch-rose-gold.jpg"
        watchNames={['Heritage Gold', 'Heritage Platinum']}
        parallaxOffset={0.3}
        reversed
      />

      {/* Urban Minimalist Collection */}
      <WatchCollection
        title="URBAN MINIMALIST"
        subtitle="MODERN SIMPLICITY"
        image="/luxury-minimalist-watch-steel-black-dial.jpg"
        watchNames={['Minimal One', 'Minimal Steel']}
        parallaxOffset={0.5}
      />

      {/* Diving Watch Collection */}
      <WatchCollection
        title="DIVE MASTER"
        subtitle="ENGINEERED FOR THE DEEP"
        image="/professional-diving-watch-submarine-yellow-bezel.jpg"
        watchNames={['Deep Explorer', 'Deep Explorer Pro']}
        parallaxOffset={0.35}
        reversed
      />

      {/* Vintage Heritage Collection */}
      <WatchCollection
        title="VINTAGE HERITAGE"
        subtitle="LEGACY REDEFINED"
        image="/luxury-vintage-style-watch-brown-leather-strap.jpg"
        watchNames={['Retro Chrono', 'Retro Legend']}
        parallaxOffset={0.45}
      />

      <Footer />
    </main>
  )
}
