import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Hero: React.FC = () => {
  const { basics } = resumeData;
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 lg:px-24 py-20 overflow-hidden">
      {/* Parallax Floating Elements */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-1/4 left-10 w-24 h-24 border border-blue-500/20 rounded-3xl -z-10 hidden lg:block"
      />
      <motion.div 
        style={{ y: y2, rotate: -rotate }}
        className="absolute bottom-1/4 right-10 w-32 h-32 border border-cyan-500/10 rounded-full -z-10 hidden lg:block"
      />
      <motion.div 
        style={{ y: y1, x: y2 }}
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-xl -z-10"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl z-10 flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
          <div className="w-12 h-[1px] bg-blue-500" />
          <span className="text-blue-500 font-mono text-sm uppercase tracking-widest">
            {basics.title}
          </span>
          <div className="w-12 h-[1px] bg-blue-500" />
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-tight"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-400 to-cyan-300">
            {basics.name}
          </span>
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed mx-auto"
        >
          {basics.summary}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-gray-500 font-mono">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-500" />
            {basics.location}
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-blue-500" />
            {basics.email}
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-blue-500" />
            {basics.phone}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-blue-600 text-white font-medium rounded-full overflow-hidden transition-all hover:bg-blue-500"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Experience <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.05, translateZ: 20 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm"
          >
            <Download size={18} /> Download CV
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full -z-10" />
    </section>
  );
};
