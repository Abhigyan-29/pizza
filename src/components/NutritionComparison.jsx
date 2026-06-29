import { motion } from 'framer-motion';
import { Check, X, ShieldAlert, Sparkles } from 'lucide-react';

export default function NutritionComparison() {
  const comparisonData = [
    {
      metric: 'Protein Per Serving',
      proza: '40g',
      prozaWin: true,
      regular: '12g',
      regularWin: false,
    },
    {
      metric: 'Calories (Entire Pizza)',
      proza: '490 kcal',
      prozaWin: true,
      regular: '850+ kcal',
      regularWin: false,
    },
    {
      metric: 'Dietary Fiber',
      proza: '8.5g (High)',
      prozaWin: true,
      regular: '1.8g (Low)',
      regularWin: false,
    },
    {
      metric: 'Dough Composition',
      proza: '100% Whole Wheat Sourdough',
      prozaWin: true,
      regular: 'Refined White Flour',
      regularWin: false,
    },
    {
      metric: 'Toppings & Ingredients',
      proza: 'Organic Farm-to-Table',
      prozaWin: true,
      regular: 'Pre-processed / Canned',
      regularWin: false,
    },
    {
      metric: 'Chemical Preservatives',
      proza: 'Zero Preservatives',
      prozaWin: true,
      regular: 'Sodium Benzoate & Nitrates',
      regularWin: false,
    },
  ];

  return (
    <section id="nutrition" className="py-24 bg-cream noise-overlay relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-basil/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-tomato/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
            Pure Math. Zero Gimmicks.
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            The Hard Numbers
          </h2>
          <p className="font-sans text-sm text-charcoal/60 mt-4 max-w-md mx-auto">
            Compare our artisanal high-protein pizzas with typical commercial offerings. The differences speak for themselves.
          </p>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-3xl premium-shadow-lg overflow-hidden border border-charcoal/5"
        >
          {/* Table Header Grid */}
          <div className="grid grid-cols-12 bg-charcoal text-cream font-sans text-xs md:text-sm font-semibold uppercase tracking-wider py-5 px-6 md:px-10 border-b border-white/10">
            <div className="col-span-5 text-left flex items-center">Nutritional Metric</div>
            <div className="col-span-3 text-center flex items-center justify-center">Regular Pizza</div>
            <div className="col-span-4 text-center flex items-center justify-center bg-basil/20 py-2.5 rounded-lg border border-basil/30">
              <Sparkles className="w-4 h-4 text-basil mr-1.5 fill-basil/10" />
              PROZA Pizza
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-charcoal/5">
            {comparisonData.map((row, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={row.metric}
                className="grid grid-cols-12 items-center py-5 md:py-6 px-6 md:px-10 hover:bg-white/40 transition-colors"
              >
                {/* Metric Title */}
                <div className="col-span-5 text-left">
                  <span className="font-sans text-sm md:text-base font-semibold text-charcoal">
                    {row.metric}
                  </span>
                </div>

                {/* Regular Pizza Data */}
                <div className="col-span-3 text-center flex flex-col md:flex-row items-center justify-center gap-1.5">
                  <X className="w-4 h-4 text-tomato/80" />
                  <span className="font-sans text-xs md:text-sm text-charcoal/60">
                    {row.regular}
                  </span>
                </div>

                {/* PROZA Pizza Data (Highlighted Column) */}
                <div className="col-span-4 text-center flex flex-col md:flex-row items-center justify-center gap-2 bg-basil/5 py-3 md:py-4 rounded-xl border border-basil/10">
                  <Check className="w-5 h-5 text-basil stroke-[2.5]" />
                  <span className="font-sans text-sm md:text-base font-bold text-basil">
                    {row.proza}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Callout Badge below table */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-white border border-charcoal/5 premium-shadow-sm">
            <ShieldAlert className="w-5 h-5 text-tomato" />
            <span className="font-sans text-xs md:text-sm text-charcoal/70">
              Nutritional values verified by accredited laboratory testing. Average per 300g serving.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
