import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-container">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-electric-blue" />
            <span className="text-xs font-mono tracking-widest text-electric-blue uppercase">Curated Exhibits</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
            Digital <span className="text-electric-blue">Masterpieces</span>
          </h2>
          <p className="text-lg text-text-dim leading-relaxed">
            A selection of projects that showcase my technical expertise and
            commitment to excellence.
          </p>
        </div>
        <a href="#" className="btn-secondary flex items-center gap-2 group">
          View All Projects <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="group relative bg-surface border border-border rounded-3xl overflow-hidden hover:border-electric-blue/50 transition-all duration-500"
          >
            <div className="aspect-video overflow-hidden relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                <a href={project.github} className="p-3 bg-white text-bg-dark rounded-full hover:bg-electric-blue transition-colors"><Github size={20} /></a>
                <a href={project.link} className="p-3 bg-white text-bg-dark rounded-full hover:bg-electric-blue transition-colors"><ExternalLink size={20} /></a>
              </div>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-mono tracking-widest text-electric-blue uppercase px-2 py-1 bg-electric-blue/10 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-electric-blue transition-colors">{project.title}</h3>
              <p className="text-sm text-text-dim leading-relaxed mb-6">
                {project.description}
              </p>
              <a href={project.link} className="inline-flex items-center gap-2 text-sm font-bold tracking-wide hover:text-electric-blue transition-colors">
                Case Study <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
