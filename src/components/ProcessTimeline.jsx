import { motion } from 'framer-motion';
import { Sprout, Wheat, Flame, Truck } from 'lucide-react';

export default function ProcessTimeline() {
  const steps = [
    {
      num: '01',
      title: 'Fresh Ingredients',
      desc: 'We prep farm-fresh vegetables and premium proteins at dawn every single day.',
      icon: <Sprout className="w-6 h-6 text-basil" />,
    },
    {
      num: '02',
      title: 'Handmade Dough',
      desc: 'Our whole wheat sourdough is hand-stretched and slow-fermented for 48 hours.',
      icon: <Wheat className="w-6 h-6 text-basil-light" />,
    },
    {
      num: '03',
      title: 'Stone Baked',
      desc: 'Cooked at 450°C in an authentic wood-fired stone oven for that blistered leopard crust.',
      icon: <Flame className="w-6 h-6 text-tomato" />,
    },
    {
      num: '04',
      title: 'Delivered Fresh',
      desc: 'Dispatched immediately in insulated eco-boxes to arrive hot and fresh at your door.',
      icon: <Truck className="w-6 h-6 text-tomato-light" />,
    },
  ];

  return (
    <section className="py-24 bg-cream noise-overlay relative overflow-hidden border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
            Our Craft
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            From Farm to Crust
          </h2>
          <p className="font-sans text-sm text-charcoal/60 mt-4 max-w-md mx-auto">
            We follow a meticulous, artisanal process to ensure every bite is packed with nutrition and gourmet flavor.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          
          {/* Animated Connecting Line */}
          <div className="absolute top-[44px] left-12 right-12 h-[2px] bg-charcoal/10 hidden lg:block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-full bg-basil"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                key={step.num}
                className="flex flex-col items-center lg:items-start text-center lg:text-left relative z-10 group"
              >
                {/* Node bubble */}
                <div className="w-20 h-20 rounded-2xl bg-white border border-charcoal/5 shadow-md flex items-center justify-center mb-6 group-hover:scale-105 group-hover:border-basil/20 transition-all duration-300 relative">
                  <div className="absolute -top-2 -right-2 bg-charcoal text-cream text-[10px] font-bold px-1.5 py-0.5 rounded-md font-sans">
                    {step.num}
                  </div>
                  {step.icon}
                </div>

                {/* Text Details */}
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-charcoal/60 leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
