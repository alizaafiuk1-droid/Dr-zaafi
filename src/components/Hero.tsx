import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-red/10 blur-[80px] rounded-full" />
      </div>

      {/* Floating Bubbles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ 
            y: '-100vh', 
            opacity: [0, 0.5, 0],
            x: Math.random() * 100 - 50 
          }}
          transition={{ 
            duration: 5 + Math.random() * 10, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute w-2 h-2 bg-white/20 rounded-full blur-[1px]"
          style={{ left: `${Math.random() * 100}%` }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1 rounded-full bg-brand-red/20 border border-brand-red/30 text-brand-red font-bold text-xs uppercase tracking-widest mb-6"
          >
            EST. 1885 • WACO, TEXAS
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-6 italic uppercase">
            One of a <br />
            <span className="text-brand-red text-glow">Kind</span> Flavor
          </h1>
          <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
            Experience the mysterious blend of 23 unique flavors. Bold, energetic, and unlike anything else on the planet.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-brand-red hover:bg-brand-red-light text-white font-bold rounded-full flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-red/20">
              SHOP NOW <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-full flex items-center gap-2 transition-all">
              EXPLORE FLAVORS <Play size={18} fill="white" />
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-black overflow-hidden">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${i}`} 
                    alt="User" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="font-bold text-sm">Join 10M+ Fans</p>
              <p className="text-xs text-white/40 italic">#DrPepperOneOfAKind</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-[3/4] animate-float">
            <img 
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop" 
              alt="Dr Pepper Can" 
              className="w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(113,1,23,0.4)]"
              referrerPolicy="no-referrer"
            />
            {/* Liquid Splash Mockup */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-red/30 blur-3xl rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
