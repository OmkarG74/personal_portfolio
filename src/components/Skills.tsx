import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section-container">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-electric-blue" />
          <span className="text-xs font-mono tracking-widest text-electric-blue uppercase">Technical Arsenal</span>
          <div className="h-[1px] w-12 bg-electric-blue" />
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
          Tools of the <span className="text-electric-blue">Trade</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILLS.map((category, idx) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="p-8 bg-surface border border-border rounded-3xl hover:border-electric-blue/30 transition-all duration-500"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-electric-blue" />
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-xs font-medium bg-surface-light border border-border rounded-full hover:bg-electric-blue/10 hover:text-electric-blue transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
