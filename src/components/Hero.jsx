import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Dumbbell, Sprout, Wheat } from 'lucide-react';

export default function Hero() {
  const floatingBadges = [
    { text: '40g Protein', icon: <Dumbbell className="w-4 h-4 text-tomato" />, x: '10%', y: '12%', delay: 0 },
    { text: '100% Whole Wheat', icon: <Wheat className="w-4 h-4 text-basil" />, x: '75%', y: '18%', delay: 0.5 },
    { text: 'Fresh Veggies', icon: <Sprout className="w-4 h-4 text-basil-light" />, x: '5%', y: '68%', delay: 1 },
    { text: 'No Preservatives', icon: <ShieldCheck className="w-4 h-4 text-tomato-light" />, x: '78%', y: '72%', delay: 1.5 },
  ];

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-cream noise-overlay overflow-hidden">
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-basil/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-tomato/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Typography & Action */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-basil/10 text-basil text-xs font-bold tracking-wider uppercase mb-6 self-start"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Pizza hua Healthy • Guilt-Free Indulgence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal leading-[1.08] mb-6"
            >
              The Protein Pizza <br />
              <span className="text-basil italic font-normal">Without</span> Compromise.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed mb-8 max-w-xl"
            >
              Fuel your muscles and feed your cravings. Packing **40g of protein** in every stone-baked, 100% whole wheat sourdough crust sourced from <a href="https://milld.com/" target="_blank" rel="noopener noreferrer" className="text-basil hover:text-basil-light hover:underline font-semibold transition-colors">Milld</a>. Topped with organic, farm-to-table vegetables and premium mozzarella.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#menu"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-sans font-semibold text-cream bg-charcoal hover:bg-basil transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Order Fresh Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#why-different"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans font-semibold text-charcoal border border-charcoal/10 hover:border-charcoal hover:bg-charcoal/5 transition-all duration-300"
              >
                Explore Ingredients
              </a>
            </motion.div>

            {/* Quick Micro-Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-charcoal/10"
            >
              <div>
                <span className="block font-serif text-3xl font-bold text-basil">40g</span>
                <span className="block font-sans text-xs text-charcoal/50 uppercase tracking-wider font-semibold mt-1">Lean Protein</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-charcoal">100%</span>
                <span className="block font-sans text-xs text-charcoal/50 uppercase tracking-wider font-semibold mt-1">Whole Wheat</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-tomato">490 kcal</span>
                <span className="block font-sans text-xs text-charcoal/50 uppercase tracking-wider font-semibold mt-1">Guilt-Free Pizza</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Pizza and Floating Badges */}
          <div className="lg:col-span-6 relative flex justify-center items-center mt-12 lg:mt-0">
            {/* Soft decorative light behind the pizza */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-basil/5 blur-3xl pointer-events-none" />

            <div className="relative w-full max-w-[500px] aspect-square">
              {/* Pizza Photo Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full drop-shadow-[0_20px_50px_rgba(27,27,27,0.15)] select-none hover:rotate-3 transition-transform duration-700"
              >
                <img
                  src="/images/hero_pizza.png"
                  alt="PROZA Premium Protein Pizza"
                  className="w-full h-full object-contain pointer-events-none"
                  loading="eager"
                />
              </motion.div>

              {/* Floating Badges */}
              {floatingBadges.map((badge, idx) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: badge.delay,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  style={{ left: badge.x, top: badge.y }}
                  className="absolute z-20"
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: idx * 0.5,
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-white/50 text-charcoal font-sans text-xs font-semibold shadow-md premium-shadow-sm whitespace-nowrap hover:scale-105 transition-transform cursor-default"
                  >
                    {badge.icon}
                    {badge.text}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
