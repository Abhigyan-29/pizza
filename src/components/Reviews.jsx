import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Rohan Mehta',
      role: 'Certified Strength Coach',
      initials: 'RM',
      text: 'As a fitness coach, pizza was always my cheat meal. PROZA completely changed the game. I get 40g of clean protein and 100% whole wheat sourdough without sacrificing that signature wood-fired texture. It is a weekly staple in my diet now.',
      rating: 5,
      avatarColor: 'bg-basil/10 text-basil',
    },
    {
      name: 'Dr. Ananya Sen',
      role: 'Clinical Nutritionist & Author',
      initials: 'AS',
      text: 'I was highly skeptical about a protein pizza tasting good. Usually, they have the texture of cardboard. But PROZA is crisp, light, and incredibly flavorful. The dough fermentation makes it very gut-friendly. Truly a masterclass in food engineering.',
      rating: 5,
      avatarColor: 'bg-tomato/10 text-tomato',
    },
    {
      name: 'Kabir Kapoor',
      role: 'Competitive Powerlifter',
      initials: 'KK',
      text: 'The macros on the Chicken Beast pizza are phenomenal. 45g of protein and only 510 calories for the entire pie. The crust is chewy and holds up perfectly to the toppings. I can easily fit this into my cut phase without feeling guilty.',
      rating: 5,
      avatarColor: 'bg-charcoal/10 text-charcoal',
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-cream noise-overlay relative overflow-hidden border-b border-charcoal/5">
      {/* Decorative spotlights */}
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-basil/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-tomato/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
            Real Reviews
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
            Approved by Experts & Athletes
          </h2>
          <p className="font-sans text-sm text-charcoal/60 mt-4 max-w-md mx-auto">
            See how nutritionists, personal trainers, and high-performance athletes are fitting PROZA into their daily macro routines.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {reviews.map((review, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              key={review.name}
              className="bg-white rounded-3xl p-8 md:p-10 border border-charcoal/5 premium-shadow hover:premium-shadow-lg transform hover:-translate-y-1.5 transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-8 right-8 w-10 h-10 text-charcoal/5 stroke-[1.5]" />

              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-tomato fill-tomato" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-base text-charcoal/80 leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-charcoal/5">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-sans font-bold text-sm ${review.avatarColor}`}>
                  {review.initials}
                </div>
                <div className="text-left">
                  <h4 className="font-serif text-base font-bold text-charcoal">
                    {review.name}
                  </h4>
                  <p className="font-sans text-xs text-charcoal/40 font-semibold tracking-wider uppercase mt-0.5">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
