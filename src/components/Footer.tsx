import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center font-display font-black text-xl italic">
              DP
            </div>
            <span className="font-display font-black text-2xl tracking-tighter">
              DR PEPPER
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            The oldest major soft drink in the United States. A unique blend of 23 flavors that delivers a one-of-a-kind taste experience.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Products</h4>
          <ul className="space-y-4 text-white/40 text-sm">
            <li><a href="#" className="hover:text-brand-red transition-colors">Dr Pepper Original</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Diet Dr Pepper</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Dr Pepper Zero Sugar</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Cherry Dr Pepper</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Limited Editions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Company</h4>
          <ul className="space-y-4 text-white/40 text-sm">
            <li><a href="#" className="hover:text-brand-red transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Sustainability</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Store Locator</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-4">Join the Fizz</h4>
            <p className="text-white/40 text-sm mb-6">Get exclusive offers and limited edition drops.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:outline-none focus:border-brand-red transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-brand-red rounded-full hover:bg-brand-red-light transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
        <p>© 2026 DR PEPPER/SEVEN UP, INC. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
};
