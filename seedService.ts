import React from 'react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-stone-100">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1920" 
          alt="Crochet background" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-stone-500 font-medium tracking-widest uppercase text-xs mb-4"
          >
            Handmade with Love
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-[1.1] mb-6"
          >
            Artistry in <br />
            <span className="italic text-stone-600">Every Stitch</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed"
          >
            Discover a curated collection of handmade crocheted treasures, 
            crafted by independent artisans from around the world.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/10">
              Shop Collection
            </button>
            <button className="bg-white text-stone-900 border border-stone-200 px-8 py-4 rounded-full font-medium hover:bg-stone-50 transition-all">
              Meet the Makers
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-12 right-12 hidden lg:flex items-center gap-6">
        <div className="flex -space-x-4">
          {[1, 2, 3].map((i) => (
            <img 
              key={i}
              src={`https://picsum.photos/seed/maker${i}/100/100`} 
              className="w-12 h-12 rounded-full border-2 border-white object-cover"
              alt="Maker"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
        <p className="text-sm font-medium text-stone-900">
          Join <span className="underline underline-offset-4">500+</span> independent creators
        </p>
      </div>
    </section>
  );
};
