import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function CountUp({ to, duration = 1.5, decimals = 0 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(to);
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const current = start + (end - start) * easeProgress;

      setCount(current);

      if (frame < totalFrames) {
        requestAnimationFrame(counter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(counter);
  }, [to, duration, isInView]);

  return (
    <span ref={countRef}>
      {count.toFixed(decimals)}
    </span>
  );
}

export default function Stats() {
  const stats = [
    {
      to: '100',
      suffix: 'K+',
      label: 'Happy Customers',
      sub: 'Guilt-free orders served nationwide',
      decimals: 0,
    },
    {
      to: '40',
      suffix: 'g',
      label: 'Protein Per Pizza',
      sub: 'More than a double protein shake',
      decimals: 0,
    },
    {
      to: '100',
      suffix: '%',
      label: 'Whole Wheat',
      sub: 'Zero white flour or hidden starches',
      decimals: 0,
    },
    {
      to: '4.9',
      suffix: '★',
      label: 'Customer Rating',
      sub: 'From 12,000+ certified reviews',
      decimals: 1,
    },
  ];

  return (
    <section className="py-20 bg-charcoal text-cream noise-overlay-dark relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border border-white/5 opacity-10 pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full border border-white/5 opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              {/* Animated Stat Value */}
              <div className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-white mb-2 flex items-baseline justify-center">
                <CountUp to={stat.to} decimals={stat.decimals} />
                <span className="text-basil font-sans font-semibold text-3xl ml-0.5">
                  {stat.suffix}
                </span>
              </div>

              {/* Labels */}
              <h3 className="font-sans text-sm md:text-base font-bold uppercase tracking-wider text-cream/90 mb-1">
                {stat.label}
              </h3>
              <p className="font-sans text-xs md:text-sm text-cream/50 max-w-[200px]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
