import { Flame, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream noise-overlay-dark border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between text-left">
            <div>
              <a href="#" className="flex items-center gap-2 mb-4 group">
                <span className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  <Flame className="w-6 h-6 text-tomato fill-tomato/10 transition-transform group-hover:scale-110" />
                  PROZA
                </span>
              </a>
              <p className="font-sans text-sm text-cream/60 leading-relaxed max-w-sm">
                Gourmet high-protein pizzas hand-baked with 100% whole wheat sourdough. The ultimate post-workout feast.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-cream/70 hover:text-white hover:border-white transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-cream/70 hover:text-white hover:border-white transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-cream/70 hover:text-white hover:border-white transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white mb-6">
              Company
            </h4>
            <div className="flex flex-col gap-3 font-sans text-sm text-cream/60">
              <a href="#story" className="hover:text-white transition-colors">Our Story</a>
              <a href="#why-different" className="hover:text-white transition-colors">Sourcing</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
              <a href="#" className="hover:text-white transition-colors">Press Kit</a>
            </div>
          </div>

          {/* Menu & Nutrition (2 cols) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white mb-6">
              Menu & Macros
            </h4>
            <div className="flex flex-col gap-3 font-sans text-sm text-cream/60">
              <a href="#menu" className="hover:text-white transition-colors">Our Pizzas</a>
              <a href="#nutrition" className="hover:text-white transition-colors">Nutrition Chart</a>
              <a href="#faq" className="hover:text-white transition-colors">Allergens</a>
              <a href="#" className="hover:text-white transition-colors">Custom Macros</a>
            </div>
          </div>

          {/* Newsletter (4 cols) */}
          <div className="lg:col-span-4 text-left">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white mb-6">
              Subscribe to the Crust Club
            </h4>
            <p className="font-sans text-sm text-cream/60 leading-relaxed mb-4">
              Get recipes, early access to new pizza drop flavors, and clean eating tips.
            </p>
            
            {/* Newsletter Input */}
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white/5 border border-white/10 rounded-l-xl px-4 py-3 font-sans text-sm text-cream placeholder-cream/40 focus:outline-none focus:border-basil transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-cream text-charcoal hover:bg-basil hover:text-cream px-5 rounded-r-xl transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 font-sans text-xs text-cream/40 gap-4">
          <p>© {currentYear} PROZA Foods Private Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cream/70 transition-colors">FSSAI License</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
