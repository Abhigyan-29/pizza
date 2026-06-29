import { motion } from 'framer-motion';
import { Wheat, Leaf, ShieldAlert, Heart, Flame } from 'lucide-react';

export default function WhyDifferent() {
  const sections = [
    {
      id: 'dough',
      icon: <Wheat className="w-6 h-6 text-basil" />,
      title: '100% Whole Wheat Sourdough',
      subtitle: 'Slow Fermented. Stoneground. Gut Friendly.',
      desc: (
        <>
          Our crust is made from organic whole wheat sourced directly from{' '}
          <a 
            href="https://milld.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-basil hover:text-basil-light hover:underline font-semibold transition-colors"
          >
            Milld
          </a>
          , stoneground to preserve the nutrient-rich bran and germ. We ferment our dough for 48 hours using wild yeast culture, creating a crisp, airy crust that is high in prebiotic fiber and easy to digest.
        </>
      ),
      badge: 'THE FOUNDATION',
      image: '/images/raw_ingredients.png',
      imageAlt: 'Artisanal whole wheat flour and dough preparation'
    },
    {
      id: 'veggies',
      icon: <Leaf className="w-6 h-6 text-basil-light" />,
      title: 'Farm-to-Table Organic Veggies',
      subtitle: 'Harvested Daily. Freshly Crisp.',
      desc: 'We partner directly with local, regenerative organic farms. From hand-picked baby spinach and crisp bell peppers to sun-ripened heirloom cherry tomatoes, every vegetable is sliced fresh daily. Never frozen, never pre-packed.',
      badge: 'THE TOPPINGS',
      image: '/images/veggie_pizza.png',
      imageAlt: 'Vibrant fresh organic vegetables'
    },
    {
      id: 'cheese',
      icon: <Heart className="w-6 h-6 text-tomato" />,
      title: 'Premium Low-Fat Mozzarella & Feta',
      subtitle: 'High Calcium. Rich Flavor. Lower Calories.',
      desc: 'Our cheese blend is sourced from grass-fed dairy farms. We use a premium low-moisture skim mozzarella, combined with gourmet Greek feta crumbs, yielding that classic gooey pull and deep flavor profile while keeping calories and fats down.',
      badge: 'THE PULL',
      image: '/images/mediterranean_pizza.png',
      imageAlt: 'Gourmet low-fat cheese melting on crust'
    },
    {
      id: 'protein',
      icon: <Flame className="w-6 h-6 text-tomato-light" />,
      title: 'Clean, Ultra-Lean Protein Sources',
      subtitle: 'Grass-Fed Paneer. Organic Chicken Breast.',
      desc: 'No processed meats. We load our pizzas with clean, seasoned chicken breast pieces or artisanal grass-fed paneer (cottage cheese). Each topping is marinated in our house herb rub and grilled to perfection, giving you 40g of protein per pizza.',
      badge: 'THE FUEL',
      image: '/images/chicken_pizza.png',
      imageAlt: 'Freshly grilled chicken breast toppings'
    },
    {
      id: 'preservatives',
      icon: <ShieldAlert className="w-6 h-6 text-charcoal" />,
      title: 'Zero Artificial Additives or Preservatives',
      subtitle: '100% Real Food. Nothing Hidden.',
      desc: 'We believe food should nourish, not harm. That is why we cook our own artisanal tomato sauce from scratch, avoid corn syrup, and use zero dough conditioners, artificial colors, or chemical preservatives. Just pure, whole food.',
      badge: 'THE PROMISE',
      image: '/images/our_story.png',
      imageAlt: 'Clean ingredients preparation'
    }
  ];

  return (
    <section id="why-different" className="py-24 md:py-32 bg-cream noise-overlay relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3"
          >
            A New Standard
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal"
          >
            Why We Are Different
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-tomato mx-auto mt-6"
          />
        </div>

        {/* Narrative Showcase */}
        <div className="flex flex-col gap-24 md:gap-36 relative">
          
          {/* Subtle connecting vertical line on desktop */}
          <div className="absolute left-1/2 top-10 bottom-10 w-[1px] bg-charcoal/10 hidden lg:block -translate-x-1/2" />

          {sections.map((section, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={section.id} 
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-150px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 text-left lg:px-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="p-2.5 rounded-xl bg-basil/5 border border-basil/10 flex items-center justify-center shadow-sm">
                      {section.icon}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-tomato uppercase">
                      {section.badge}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-2 leading-tight">
                    {section.title}
                  </h3>
                  
                  <h4 className="font-sans text-sm font-medium text-basil mb-4 italic">
                    {section.subtitle}
                  </h4>
                  
                  <p className="font-sans text-base text-charcoal/70 leading-relaxed">
                    {section.desc}
                  </p>
                </motion.div>

                {/* Vertical Center Indicator node */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-cream border border-charcoal/10 justify-center items-center hidden lg:flex z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-basil" />
                </div>

                {/* Visual Image Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-150px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 w-full"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden premium-shadow group border border-charcoal/5">
                    {/* Hover Zoom Effect */}
                    <img 
                      src={section.image} 
                      alt={section.imageAlt} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Editorial Border Overlay */}
                    <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
