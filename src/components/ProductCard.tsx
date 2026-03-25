import React from 'react';
import { motion } from 'motion/react';
import { Plus, Heart } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative glass-card rounded-3xl p-6 transition-all hover:bg-white/10"
    >
      <button className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-brand-red transition-colors z-10">
        <Heart size={18} />
      </button>

      <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl">
        <motion.img
          whileHover={{ scale: 1.1, rotate: 5 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <div className="flex gap-2">
            {product.flavorProfile.map((flavor) => (
              <span key={flavor} className="text-[10px] font-bold uppercase bg-brand-red px-2 py-1 rounded">
                {flavor}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest">
            {product.category}
          </span>
          <span className="font-display font-black text-xl">${product.price}</span>
        </div>
        <h3 className="text-xl font-bold group-hover:text-brand-red transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-white/40 line-clamp-2">
          {product.description}
        </p>
      </div>

      <button className="w-full mt-6 py-4 bg-white text-brand-black font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-brand-red hover:text-white transition-all active:scale-95">
        ADD TO CART <Plus size={18} />
      </button>
    </motion.div>
  );
};
