import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Code, Rocket } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-electric-blue" />
            <span className="text-xs font-mono tracking-widest text-electric-blue uppercase">The Architect's Story</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
            Crafting Digital <br />
            <span className="text-electric-blue">Masterpieces</span>
          </h2>
          <p className="text-lg text-text-dim mb-12 leading-relaxed">
            I am a Computer Engineer with a passion for building robust, scalable, and
            user-centric digital solutions. My approach combines technical rigor with
            creative problem-solving to deliver experiences that are both functional
            and aesthetically pleasing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-surface-light rounded-xl border border-border">
                <GraduationCap size={24} className="text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Education</h4>
                <p className="text-sm text-text-dim">B.E. in Computer Engineering</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-surface-light rounded-xl border border-border">
                <Code size={24} className="text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Focus Areas</h4>
                <p className="text-sm text-text-dim">Full-Stack, Cloud, AI</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square rounded-3xl overflow-hidden border border-border group"
        >
          <img
            src="https://picsum.photos/seed/omkar/800/800"
            alt="Omkar Gaonkar"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <div className="flex items-center gap-3 px-4 py-2 bg-electric-blue/10 backdrop-blur-md border border-electric-blue/20 rounded-full">
              <Rocket size={16} className="text-electric-blue" />
              <span className="text-xs font-semibold tracking-wide">Innovating since 2021</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
