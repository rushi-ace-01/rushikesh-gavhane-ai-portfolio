import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 px-6 lg:px-24 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-col items-center md:items-start gap-6">
          <div className="text-3xl font-bold tracking-tighter text-white">
            RG<span className="text-blue-500">.</span>
          </div>
          <p className="text-gray-500 text-sm max-w-xs text-center md:text-left leading-relaxed">
            Building the future of AI-powered systems and intelligent automation.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <a href="https://github.com/rushi-ace-01" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 text-gray-400 hover:bg-blue-500 hover:text-white transition-all duration-500">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/rushikesh-gavhane-281436251/" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 text-gray-400 hover:bg-blue-500 hover:text-white transition-all duration-500">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${resumeData.basics.email}`} className="p-4 rounded-2xl bg-white/5 text-gray-400 hover:bg-blue-500 hover:text-white transition-all duration-500">
            <Mail size={24} />
          </a>
        </div>

        <motion.button 
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, rotate: 5, translateZ: 30 }}
          whileTap={{ scale: 0.9 }}
          className="group p-6 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:border-blue-500/50 hover:text-blue-500 transition-all duration-500 shadow-2xl"
        >
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      </div>

      <div className="mt-20 text-center text-xs font-mono text-gray-600 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Rushikesh Gavhane. All rights reserved.
      </div>

      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full -z-10" />
    </footer>
  );
};
