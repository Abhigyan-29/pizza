import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: 'How does a PROZA pizza have 40g of protein?',
      a: 'We achieve this high protein density through two key areas: our dough and our toppings. Our stoneground whole wheat crust contains higher natural grain protein than refined white flour, and we load our toppings with lean, high-yield protein sources—such as grilled chicken breast, fresh grass-fed paneer, and a premium skim mozzarella cheese blend.',
    },
    {
      q: 'Is the dough really 100% whole wheat?',
      a: (
        <>
          Yes, absolutely. We use zero white flour, cornstarch, or hidden stabilizers. Our flour is sourced from{' '}
          <a 
            href="https://milld.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-basil hover:text-basil-light hover:underline font-semibold transition-colors"
          >
            Milld
          </a>
          , milled from organic heirloom whole wheat berries. It is then slow-fermented for 48 hours using our wild yeast sourdough starter. This long fermentation breaks down gluten and phytic acid, making it gut-friendly and rich in prebiotic fiber.
        </>
      ),
    },
    {
      q: 'How do the calories compare to standard pizzas?',
      a: 'A standard takeout pizza of similar size can easily exceed 850 to 1,000 calories due to refined flour, high-fat cheeses, and added sugars. PROZA pizzas range between 460 and 525 calories for the entire pizza because we use lean proteins, skim cheeses, and zero added sugar or oils in our marinara sauce.',
    },
    {
      q: 'Do you deliver fresh or frozen?',
      a: 'We never deliver frozen. Every pizza is stretched, topped, and baked fresh in our high-heat stone ovens upon receiving your order. It is packed immediately in insulated eco-friendly boxes and dispatched hot so you can enjoy it fresh.',
    },
    {
      q: 'Are your pizzas suitable for diabetics or keto diets?',
      a: 'Because we use 100% whole wheat sourdough, our crust has a much lower glycemic index (GI) than standard white flour pizzas, meaning it won\'t spike blood sugar levels as drastically. However, it does contain healthy complex carbohydrates, so it is not strictly keto. We recommend checking our nutrition charts for exact carb breakdowns.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-cream noise-overlay relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
            Got Questions?
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-charcoal/5 premium-shadow-sm overflow-hidden transition-all duration-300 hover:border-charcoal/10"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 px-6 md:px-8 flex items-center justify-between text-left font-serif text-base md:text-lg font-bold text-charcoal cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="ml-4 flex-shrink-0 p-1 rounded-full bg-charcoal/5 text-charcoal">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 md:px-8 pb-6 pt-1 font-sans text-sm md:text-base text-charcoal/70 leading-relaxed border-t border-charcoal/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
