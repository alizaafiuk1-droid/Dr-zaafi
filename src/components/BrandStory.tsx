import React from 'react';
import { motion } from 'motion/react';
import { History, MapPin, Users, Award } from 'lucide-react';

export const BrandStory: React.FC = () => {
  const milestones = [
    {
      year: "1885",
      title: "The Birth of a Legend",
      description: "Charles Alderton creates the unique 23-flavor blend in Waco, Texas.",
      icon: <History className="text-brand-red" />
    },
    {
      year: "1904",
      title: "World's Fair Debut",
      description: "Dr Pepper is introduced to millions at the St. Louis World's Fair.",
      icon: <MapPin className="text-brand-red" />
    },
    {
      year: "1960s",
      title: "One of a Kind",
      description: "The iconic slogan is born, celebrating the unique taste profile.",
      icon: <Award className="text-brand-red" />
    },
    {
      year: "Today",
      title: "Global Icon",
      description: "Loved by millions across the globe for its mysterious, bold flavor.",
      icon: <Users className="text-brand-red" />
    }
  ];

  return (
    <section className="py-24 px-6 bg-brand-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase mb-6">
            Our <span className="text-brand-red">Heritage</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            From a small pharmacy in Texas to a global phenomenon. Discover the journey of the most unique flavor in history.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative p-8 glass-card rounded-[32px] group hover:border-brand-red/50 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-red/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="text-4xl font-black text-brand-red/20 absolute top-8 right-8 group-hover:text-brand-red/40 transition-colors">
                {item.year}
              </span>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/40 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Cinematic Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-24 relative rounded-[40px] overflow-hidden aspect-[21/9] group"
        >
          <img 
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2000&auto=format&fit=crop" 
            alt="Heritage" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12">
            <h3 className="text-4xl font-black italic uppercase mb-2">The 23 Flavors</h3>
            <p className="text-white/60 max-w-md">A secret recipe that has remained unchanged for over 135 years.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
