'use client'

export default function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-light tracking-widest text-foreground mb-4">CHRONOS</h3>
            <p className="text-foreground/60 font-light text-sm">Crafting timeless precision since 2010.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-light tracking-wide text-foreground mb-4">SHOP</h4>
            <ul className="space-y-2 text-sm font-light text-foreground/60">
              <li><a href="#" className="hover:text-primary transition-colors">All Watches</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sale</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-light tracking-wide text-foreground mb-4">SUPPORT</h4>
            <ul className="space-y-2 text-sm font-light text-foreground/60">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-light tracking-wide text-foreground mb-4">CONNECT</h4>
            <ul className="space-y-2 text-sm font-light text-foreground/60">
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pinterest</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm font-light text-foreground/60">
          <p>&copy; 2025 Chronos. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
