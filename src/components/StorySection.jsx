import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function StorySection() {
  return (
    <section id="story" className="py-24 md:py-32 bg-cream noise-overlay relative overflow-hidden border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Editorial Typography & Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-left"
          >
            <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
              The Genesis
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-[1.1] mb-6">
              Born from Frustration. <br />
              <span className="text-basil italic font-normal">Perfected</span> through Science.
            </h2>
            
            <div className="h-[2px] bg-tomato w-20 mb-8" />

            <p className="font-sans text-base text-charcoal/70 leading-relaxed mb-6">
              Like many fitness enthusiasts, our founders faced a constant dilemma: hit their daily protein targets or satisfy their intense cravings for a slice of wood-fired pizza. The options on the market were disappointing—either high-calorie fast food that set back progress, or "healthy" frozen alternatives that tasted like cardboard.
            </p>

            <p className="font-sans text-base text-charcoal/70 leading-relaxed mb-8">
              So, we gathered a team of Neapolitan pizzaiolos and nutrition scientists. We spent 14 months testing sourdough fermentation times, flour blends, and grass-fed dairy sourcing. 
            </p>

            <p className="font-sans text-base text-charcoal font-semibold leading-relaxed mb-8">
              The result? **PROZA.** A premium pizza with 40g of protein, 100% organic toppings, and a perfectly blistered crust. Absolutely zero compromise.
            </p>

            <a
              href="#menu"
              className="inline-flex items-center gap-2 text-charcoal hover:text-basil font-sans font-bold text-sm group transition-colors duration-300"
            >
              Explore Our Macro-Friendly Menu
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Right Side: High-End Magazine Photo Layout */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Main Picture */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden premium-shadow border border-charcoal/5 group">
              <img
                src="/images/our_story.png"
                alt="Chef preparing stone-baked pizza"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                loading="lazy"
              />
              {/* Artistic vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Float Overlay Box */}
            <div className="absolute -bottom-6 -right-4 bg-white px-6 py-5 rounded-2xl border border-charcoal/5 premium-shadow max-w-[200px] text-left hidden sm:block">
              <span className="font-serif text-3xl font-bold text-basil italic">14+</span>
              <span className="block font-sans text-xs text-charcoal/50 uppercase tracking-wider font-semibold mt-1">
                Months of R&D
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
