import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-container">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-electric-blue" />
            <span className="text-xs font-mono tracking-widest text-electric-blue uppercase">Professional Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
            Career <span className="text-electric-blue">Evolution</span>
          </h2>
          <p className="text-lg text-text-dim leading-relaxed">
            A timeline of my professional growth and key contributions to the tech ecosystem.
          </p>
        </div>
      </div>

      <div className="space-y-12">
        {EXPERIENCE.map((exp, idx) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 bg-surface border border-border rounded-3xl hover:border-electric-blue/30 transition-all duration-500"
          >
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-electric-blue/10 rounded-lg">
                  <Briefcase size={18} className="text-electric-blue" />
                </div>
                <span className="text-sm font-bold tracking-widest text-electric-blue uppercase">{exp.period}</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-2">{exp.company}</h3>
              <p className="text-lg font-medium text-text-dim">{exp.role}</p>
            </div>

            <div className="lg:col-span-9">
              <p className="text-lg text-text-dim mb-8 leading-relaxed">
                {exp.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exp.achievements.map((achievement) => (
                  <div key={achievement} className="flex items-center gap-3 p-4 bg-surface-light border border-border rounded-2xl group-hover:border-electric-blue/20 transition-all duration-500">
                    <CheckCircle2 size={18} className="text-electric-blue shrink-0" />
                    <span className="text-sm font-medium text-text-dim">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
