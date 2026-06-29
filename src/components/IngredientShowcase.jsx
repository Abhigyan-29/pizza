import { motion } from 'framer-motion';
import { Sparkles, Sprout, ShieldCheck, Heart } from 'lucide-react';

export default function IngredientShowcase() {
  return (
    <section className="py-24 bg-cream noise-overlay relative overflow-hidden border-t border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Collage Panel */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden premium-shadow border border-charcoal/5">
              <img 
                src="/images/raw_ingredients.png" 
                alt="PROZA Raw Fresh Ingredients Collage" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Floating Callout 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-6 -left-4 md:left-6 bg-white p-5 rounded-2xl border border-charcoal/5 premium-shadow max-w-[260px] text-left hidden sm:block"
            >
              <span className="inline-flex p-2 rounded-xl bg-basil/5 text-basil mb-3">
                <Sprout className="w-5 h-5" />
              </span>
              <h4 className="font-serif text-lg font-bold text-charcoal mb-1">100% Organic</h4>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                Every herb, vegetable, and grain is sourced from certified organic farms.
              </p>
            </motion.div>

            {/* Overlapping Floating Callout 2 */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: -20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -top-6 -right-4 md:right-6 bg-charcoal text-cream p-5 rounded-2xl border border-white/10 premium-shadow max-w-[240px] text-left hidden sm:block"
            >
              <span className="inline-flex p-2 rounded-xl bg-white/10 text-cream mb-3">
                <ShieldCheck className="w-5 h-5 text-tomato" />
              </span>
              <h4 className="font-serif text-lg font-bold text-cream mb-1">No Compromise</h4>
              <p className="font-sans text-xs text-white/60 leading-relaxed">
                Zero refined sugars, zero chemicals, zero artificial oils. Real ingredients.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Copy & Ingredient List */}
          <div className="lg:col-span-5 text-left flex flex-col justify-center lg:pl-6">
            <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
              Unrivaled Quality
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-tight mb-6">
              The Ingredient Manifesto
            </h2>
            <p className="font-sans text-base text-charcoal/70 leading-relaxed mb-8">
              We did not just tweak the standard pizza recipe—we rewrote it. Every single ingredient has been selected for its health benefits, macro profile, and exceptional flavor.
            </p>

            {/* Ingredient List with Details */}
            <div className="flex flex-col gap-6">
              {[
                { title: 'Stoneground Whole Wheat Sourdough', desc: 'Slow-fermented for 48 hours. Rich in complex carbs and fiber.' },
                { title: 'Grass-Fed Paneer & Chicken Breast', desc: 'Grilled chicken breast and cottage cheese chunks high in clean protein.' },
                { title: 'Low-Moisture Skim Mozzarella', desc: 'A premium cheese that melts beautifully with 40% less fat than standard cheese.' },
                { title: 'Fresh Italian Basil & Oregano', desc: 'Grown locally, harvested fresh. Full of antioxidants and essential oils.' },
              ].map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  key={item.title}
                  className="flex gap-4 items-start"
                >
                  <span className="mt-1 text-tomato font-bold font-serif">•</span>
                  <div>
                    <h4 className="font-sans text-base font-bold text-charcoal mb-0.5">
                      {item.title}
                    </h4>
                    <p className="font-sans text-sm text-charcoal/60">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
