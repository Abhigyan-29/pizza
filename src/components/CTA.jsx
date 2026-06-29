import { motion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-cream noise-overlay relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Banner Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-charcoal rounded-[32px] p-8 md:p-16 lg:p-20 text-center relative overflow-hidden noise-overlay-dark premium-shadow-lg border border-white/5"
        >
          {/* Subtle Ambient Light Gradients */}
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-basil/15 rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-tomato/15 rounded-full filter blur-3xl pointer-events-none" />

          {/* Icon */}
          <div className="inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 text-tomato mb-6">
            <Flame className="w-8 h-8 fill-tomato/15" />
          </div>

          {/* Typography */}
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6 max-w-3xl mx-auto">
            Eat Pizza. <br className="sm:hidden" />
            Hit Your Protein Goal.
          </h2>
          
          <p className="font-sans text-sm md:text-base text-cream/70 leading-relaxed mb-10 max-w-xl mx-auto">
            No dry chicken breast. No chalky shakes. Just wood-fired, artisanal sourdough protein pizza delivered fresh to your door. Indulgence without the guilt.
          </p>

          {/* Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 px-8 py-4.5 rounded-full font-sans font-semibold text-charcoal bg-cream hover:bg-basil hover:text-cream transition-colors duration-300 shadow-xl cursor-pointer"
            >
              Order Fresh Today
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Subtext */}
          <p className="font-sans text-xs text-cream/40 mt-6 tracking-wide">
            Delivering hot in major pin codes. Guaranteed fresh or your money back.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
