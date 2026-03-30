import React from 'react';
import { motion } from 'motion/react';
import { Award, Star, Trophy } from 'lucide-react';
import { RECOGNITIONS } from '../constants';

export const Recognitions: React.FC = () => {
  return (
    <section id="recognitions" className="section-container">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-deep-gold" />
          <span className="text-xs font-mono tracking-widest text-deep-gold uppercase">Accolades & Honors</span>
          <div className="h-[1px] w-12 bg-deep-gold" />
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
          Industry <span className="text-deep-gold">Recognitions</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {RECOGNITIONS.map((recognition, idx) => (
          <motion.div
            key={recognition}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="p-8 bg-surface border border-border rounded-3xl hover:border-deep-gold/30 transition-all duration-500 group"
          >
            <div className="w-12 h-12 bg-deep-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-deep-gold/20 transition-colors">
              {idx === 0 ? <Trophy className="text-deep-gold" /> : idx === 1 ? <Award className="text-deep-gold" /> : <Star className="text-deep-gold" />}
            </div>
            <p className="text-lg font-bold leading-tight">
              {recognition}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
