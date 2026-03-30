import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Recognitions } from './components/Recognitions';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-white selection:bg-electric-blue selection:text-bg-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Recognitions />
        <Contact />
      </main>
      
      <footer className="py-12 border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-2xl font-extrabold tracking-tighter text-electric-blue">
            OG<span className="text-white">.</span>
          </div>
          <p className="text-sm text-text-dim font-mono tracking-widest uppercase">
            © 2026 Omkar Gaonkar. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#home" className="text-xs font-mono tracking-widest text-text-dim uppercase hover:text-electric-blue transition-colors">Back to Top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
