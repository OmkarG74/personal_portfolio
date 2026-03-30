import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-electric-blue" />
            <span className="text-xs font-mono tracking-widest text-electric-blue uppercase">Let's build something great</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">
            Initiate <br />
            <span className="text-electric-blue">Collaboration</span>
          </h2>
          <p className="text-lg text-text-dim mb-12 leading-relaxed">
            I am always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-surface border border-border rounded-2xl group-hover:border-electric-blue/30 transition-all duration-500">
                <Mail size={24} className="text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email</h4>
                <p className="text-sm text-text-dim">omkar.gaonkar@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-surface border border-border rounded-2xl group-hover:border-electric-blue/30 transition-all duration-500">
                <Phone size={24} className="text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Phone</h4>
                <p className="text-sm text-text-dim">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-surface border border-border rounded-2xl group-hover:border-electric-blue/30 transition-all duration-500">
                <MapPin size={24} className="text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Location</h4>
                <p className="text-sm text-text-dim">Goa, India</p>
              </div>
            </div>
          </div>

          <div className="flex gap-6 mt-12">
            <a href="#" className="p-4 bg-surface border border-border rounded-full hover:bg-electric-blue hover:text-bg-dark transition-all duration-500"><Github size={20} /></a>
            <a href="#" className="p-4 bg-surface border border-border rounded-full hover:bg-electric-blue hover:text-bg-dark transition-all duration-500"><Linkedin size={20} /></a>
            <a href="#" className="p-4 bg-surface border border-border rounded-full hover:bg-electric-blue hover:text-bg-dark transition-all duration-500"><Twitter size={20} /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 md:p-12 bg-surface border border-border rounded-3xl"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono tracking-widest text-text-dim uppercase">Full Name</label>
                <input type="text" className="w-full p-4 bg-surface-light border border-border rounded-2xl focus:border-electric-blue outline-none transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono tracking-widest text-text-dim uppercase">Email Address</label>
                <input type="email" className="w-full p-4 bg-surface-light border border-border rounded-2xl focus:border-electric-blue outline-none transition-all" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono tracking-widest text-text-dim uppercase">Subject</label>
              <input type="text" className="w-full p-4 bg-surface-light border border-border rounded-2xl focus:border-electric-blue outline-none transition-all" placeholder="Project Inquiry" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono tracking-widest text-text-dim uppercase">Message</label>
              <textarea rows={5} className="w-full p-4 bg-surface-light border border-border rounded-2xl focus:border-electric-blue outline-none transition-all resize-none" placeholder="How can I help you?" />
            </div>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
