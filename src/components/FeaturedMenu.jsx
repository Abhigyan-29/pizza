import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Star, ShoppingBag, Plus } from 'lucide-react';

export default function FeaturedMenu() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [addedItems, setAddedItems] = useState({});

  const pizzas = [
    {
      id: 'power-paneer',
      name: 'Power Paneer',
      category: 'veg',
      protein: '38g',
      calories: '480 kcal',
      price: '₹549',
      image: '/images/veggie_pizza.png',
      ingredients: 'Grass-fed paneer cubes, green bell peppers, red onions, low-fat mozzarella, fresh oregano.',
      rating: 4.8,
    },
    {
      id: 'chicken-beast',
      name: 'Chicken Beast',
      category: 'non-veg',
      protein: '45g',
      calories: '510 kcal',
      price: '₹599',
      image: '/images/chicken_pizza.png',
      ingredients: 'Grilled organic chicken breast, sliced jalapenos, red onions, hickory BBQ swirl, skim mozzarella.',
      rating: 4.9,
    },
    {
      id: 'veggie-supreme',
      name: 'Veggie Protein Supreme',
      category: 'veg',
      protein: '36g',
      calories: '460 kcal',
      price: '₹529',
      image: '/images/veggie_pizza.png',
      ingredients: 'Crisp baby broccoli florets, baby spinach, golden sweet corn, cherry tomatoes, clean marinara.',
      rating: 4.7,
    },
    {
      id: 'mediterranean-muscle',
      name: 'Mediterranean Muscle',
      category: 'veg',
      protein: '39g',
      calories: '495 kcal',
      price: '₹579',
      image: '/images/mediterranean_pizza.png',
      ingredients: 'Kalamata olives, crumbled greek feta, baby spinach, cherry tomatoes, virgin olive oil drizzle.',
      rating: 4.8,
    },
    {
      id: 'spicy-tandoori',
      name: 'Spicy Tandoori Protein',
      category: 'non-veg',
      protein: '44g',
      calories: '525 kcal',
      price: '₹629',
      image: '/images/chicken_pizza.png',
      ingredients: 'Tandoori-spiced chicken chunks, yellow bell peppers, coriander leaves, mint chutney drizzle.',
      rating: 4.9,
    },
    {
      id: 'farm-fresh-elite',
      name: 'Farm Fresh Elite',
      category: 'veg',
      protein: '37g',
      calories: '470 kcal',
      price: '₹559',
      image: '/images/hero_pizza.png',
      ingredients: 'Hand-sliced button mushrooms, baby spinach, sweet red bell peppers, premium low-fat mozzarella.',
      rating: 4.8,
    },
  ];

  const filteredPizzas = activeFilter === 'all' 
    ? pizzas 
    : pizzas.filter(pizza => pizza.category === activeFilter);

  const handleAddToCart = (id) => {
    setAddedItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  return (
    <section id="menu" className="py-24 bg-cream noise-overlay relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="text-left">
            <span className="text-xs font-semibold tracking-widest text-basil uppercase block mb-3">
              Crafted For Performance
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
              The Protein Menu
            </h2>
            <p className="font-sans text-sm text-charcoal/60 mt-3 max-w-md">
              Freshly stone-baked pizzas packed with macro-nutrients and high-quality artisanal ingredients.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex bg-charcoal/5 p-1 rounded-full border border-charcoal/10 self-start md:self-end">
            {['all', 'veg', 'non-veg'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-charcoal text-cream shadow-sm'
                    : 'text-charcoal/60 hover:text-charcoal'
                }`}
              >
                {filter === 'all' && 'Show All'}
                {filter === 'veg' && 'Veg Protein'}
                {filter === 'non-veg' && 'Meat Protein'}
              </button>
            ))}
          </div>
        </div>

        {/* Pizzas Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredPizzas.map((pizza) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={pizza.id}
                className="bg-white rounded-3xl overflow-hidden border border-charcoal/5 premium-shadow hover:premium-shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream border-b border-charcoal/5 group">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Rating Tag */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold text-charcoal shadow-sm">
                    <Star className="w-3.5 h-3.5 text-tomato fill-tomato" />
                    {pizza.rating}
                  </div>

                  {/* Macros Tags */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <div className="bg-basil text-cream px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold shadow-sm">
                      <Flame className="w-3.5 h-3.5 fill-cream/20" />
                      {pizza.protein} Protein
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div className="text-left">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-charcoal leading-tight">
                        {pizza.name}
                      </h3>
                      <span className="font-sans text-lg font-bold text-basil whitespace-nowrap">
                        {pizza.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-charcoal/40 uppercase tracking-widest font-semibold mb-3">
                      {pizza.calories} / Whole Pizza
                    </p>

                    <p className="font-sans text-sm text-charcoal/70 leading-relaxed mb-6 line-clamp-3">
                      {pizza.ingredients}
                    </p>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(pizza.id)}
                    className={`w-full py-3.5 rounded-2xl font-sans font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      addedItems[pizza.id]
                        ? 'bg-basil text-cream shadow-md'
                        : 'bg-charcoal hover:bg-basil text-cream shadow-md hover:shadow-lg'
                    }`}
                  >
                    {addedItems[pizza.id] ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Quick Add
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
