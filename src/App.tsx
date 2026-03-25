import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { FlavorQuiz } from './components/FlavorQuiz';
import { BrandStory } from './components/BrandStory';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';
import { Page, PRODUCTS } from './types';
import { Sparkles, ShoppingBag, Zap, Star } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            
            {/* Featured Products */}
            <section className="py-24 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                  <div>
                    <h2 className="text-5xl md:text-6xl font-black italic uppercase mb-4">
                      Featured <span className="text-brand-red">Flavors</span>
                    </h2>
                    <p className="text-white/60 max-w-xl">
                      Explore our most popular blends, crafted with the secret 23 flavors that define the Dr Pepper experience.
                    </p>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold transition-all"
                  >
                    VIEW ALL PRODUCTS
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {PRODUCTS.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              </div>
            </section>

            {/* Why it's different Section */}
            <section className="py-24 px-6 bg-brand-red/5">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                  <div className="absolute -inset-4 bg-brand-red/20 blur-3xl rounded-full" />
                  <img 
                    src="https://images.unsplash.com/photo-1543251758-5fa21e6a059c?q=80&w=800&auto=format&fit=crop" 
                    alt="Flavor" 
                    className="relative rounded-[40px] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-8">
                  <h2 className="text-5xl font-black italic uppercase leading-tight">
                    The Secret of <br />
                    <span className="text-brand-red">23 Flavors</span>
                  </h2>
                  <p className="text-lg text-white/60 leading-relaxed">
                    It's not a cola, it's not a root beer. It's a unique category of its own. Our mysterious blend of 23 flavors creates a taste profile that is bold, complex, and impossible to replicate.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { icon: <Zap className="text-brand-red" />, title: "Bold Energy", desc: "Fuel your day" },
                      { icon: <Star className="text-brand-red" />, title: "Unique Taste", desc: "23 secret flavors" },
                      { icon: <Sparkles className="text-brand-red" />, title: "Premium Quality", desc: "Since 1885" },
                      { icon: <ShoppingBag className="text-brand-red" />, title: "Limited Drops", desc: "Exclusive releases" }
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-sm">
                          {item.icon} {item.title}
                        </div>
                        <p className="text-xs text-white/40">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <FlavorQuiz />
            <BrandStory />
          </>
        );
      case 'products':
        return (
          <section className="pt-32 pb-24 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-6xl font-black italic uppercase mb-6">Our <span className="text-brand-red">Collection</span></h1>
                <p className="text-white/60 max-w-2xl mx-auto">From the original classic to our latest limited editions, find your perfect blend.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...PRODUCTS, ...PRODUCTS].map((product, i) => (
                  <ProductCard key={`${product.id}-${i}`} product={product} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      case 'experience':
        return <FlavorQuiz />;
      case 'story':
        return <BrandStory />;
      case 'shop':
        return (
          <section className="pt-32 pb-24 px-6 flex flex-col items-center justify-center min-h-[60vh]">
            <ShoppingBag size={64} className="text-brand-red mb-8 animate-bounce" />
            <h1 className="text-4xl font-black uppercase italic mb-4">Shop Coming Soon</h1>
            <p className="text-white/60">We're brewing something special. Stay tuned for our direct-to-consumer shop.</p>
            <button 
              onClick={() => setCurrentPage('home')}
              className="mt-8 px-8 py-4 bg-brand-red text-white font-bold rounded-full"
            >
              BACK TO HOME
            </button>
          </section>
        );
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <AIChat />

      {/* Lead Capture Popup (Mock) */}
      <AnimatePresence>
        {/* This would normally be triggered by exit intent or timer */}
        {false && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-brand-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-lg w-full glass-card rounded-[40px] p-12 text-center relative"
            >
              <button className="absolute top-6 right-6 text-white/40 hover:text-white">
                <Sparkles size={24} />
              </button>
              <h3 className="text-4xl font-black italic uppercase mb-4">Wait! Don't Miss Out</h3>
              <p className="text-white/60 mb-8">Join the inner circle and get 15% off your first order + exclusive access to limited drops.</p>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 focus:outline-none focus:border-brand-red"
                />
                <button className="w-full py-4 bg-brand-red text-white font-black rounded-full shadow-lg shadow-brand-red/20">
                  GET MY DISCOUNT
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
