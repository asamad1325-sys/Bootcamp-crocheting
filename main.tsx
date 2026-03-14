import React, { useState, useEffect } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ErrorBoundary } from './components/ErrorBoundary';
import { subscribeToAuthChanges } from './services/authService';
import { subscribeToProducts, testConnection } from './services/productService';
import { seedDatabase } from './services/seedService';
import { Product } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    testConnection();
    
    const unsubscribeAuth = subscribeToAuthChanges((currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });

    const unsubscribeProducts = subscribeToProducts((newProducts) => {
      setProducts(newProducts);
      setLoading(false);
      
      // Auto-seed if empty (for demo)
      if (newProducts.length === 0 && !loading) {
        seedDatabase();
      }
    });

    return () => {
      unsubscribeAuth();
      unsubscribeProducts();
    };
  }, []);

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-stone-400 font-serif italic text-xl"
        >
          Stitching your experience...
        </motion.div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-stone-50 selection:bg-stone-200">
        <Navbar user={user} />
        
        <main>
          <Hero />
          
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center py-20"
              >
                <div className="w-8 h-8 border-2 border-stone-200 border-t-stone-900 rounded-full animate-spin"></div>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <ProductGrid 
                  title="Featured Creations" 
                  products={products} 
                />
                
                {/* Categories Section */}
                <section className="bg-stone-900 py-24 text-white overflow-hidden">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                      <div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                          Explore our <br />
                          <span className="italic text-stone-400">Handcrafted Categories</span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                          {['Apparel', 'Home Decor', 'Accessories', 'Toys'].map((cat) => (
                            <button 
                              key={cat}
                              className="group p-6 border border-stone-800 rounded-2xl hover:bg-stone-800 transition-all text-left"
                            >
                              <span className="text-stone-500 text-xs font-bold uppercase tracking-widest block mb-2">Category</span>
                              <span className="text-xl font-serif font-medium group-hover:translate-x-1 transition-transform inline-block">{cat}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="relative">
                        <div className="aspect-square rounded-full overflow-hidden border-8 border-stone-800">
                          <img 
                            src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&q=80&w=1000" 
                            alt="Crochet Detail" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="absolute -bottom-8 -left-8 bg-white text-stone-900 p-8 rounded-3xl shadow-2xl max-w-xs">
                          <p className="text-sm italic leading-relaxed">
                            "Every piece tells a story of patience, skill, and the human touch that machines can never replicate."
                          </p>
                          <p className="mt-4 font-bold text-xs uppercase tracking-widest">— The Stitch & Soul Philosophy</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Newsletter / Footer CTA */}
                <section className="py-24 bg-stone-50">
                  <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">Join the Craft Community</h2>
                    <p className="text-stone-600 mb-10">Get weekly updates on new arrivals, maker stories, and exclusive offers.</p>
                    <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                      <input 
                        type="email" 
                        placeholder="your@email.com" 
                        className="flex-1 bg-white border border-stone-200 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-stone-900/20 transition-all"
                      />
                      <button className="bg-stone-900 text-white px-8 py-3 rounded-full font-medium hover:bg-stone-800 transition-all">
                        Subscribe
                      </button>
                    </form>
                  </div>
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="bg-stone-100 border-t border-stone-200 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-stone-500 text-sm">
              © 2026 Stitch & Soul. All rights reserved. Crafted with care.
            </p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
