'use client'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />

      {/* Animated Background Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light tracking-wider text-foreground mb-6 animate-fade-in-up">
          TIMELESS ELEGANCE
        </h1>

        <p className="text-lg sm:text-xl text-foreground/60 font-light mb-12 animate-fade-in-up max-w-2xl mx-auto" style={{ animationDelay: '0.1s' }}>
          Crafted precision meets artistic vision. Each timepiece tells a story of dedication, innovation, and timeless design.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button className="px-10 py-3 bg-primary text-primary-foreground font-light tracking-wide hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            EXPLORE NOW
          </button>
          <button className="px-10 py-3 border border-primary text-primary font-light tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            VIEW COLLECTION
          </button>
        </div>
      </div>

      {/* Watch Display */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
        <div className="relative w-80 h-80 rounded-full border border-primary/20 flex items-center justify-center overflow-hidden group">
          <img
            src="/luxury-wrist-watch-gold-black.jpg"
            alt="Featured Watch"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 border border-primary/40 rounded-full" />
        </div>
      </div>
    </section>
  )
}
