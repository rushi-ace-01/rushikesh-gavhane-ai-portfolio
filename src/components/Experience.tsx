import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ChevronDown, ChevronUp, ExternalLink, Sparkles, X } from 'lucide-react';
import resumeData from '../data/resume.json';
import { TiltCard } from './TiltCard';

export const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [selectedProject, setSelectedProject] = useState<typeof resumeData.projects[0] | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  // Extracting metrics/impactful bullets
  const impactHighlights = resumeData.projects.flatMap(p => 
    p.bullets.filter(b => b.includes('%') || b.includes('+') || b.includes('reduced') || b.includes('increased'))
  );

  return (
    <section id="experience" className="py-32 px-6 lg:px-24 bg-black/50 backdrop-blur-sm relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">
              Professional <span className="text-blue-500">Journey</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              A timeline of technical excellence and AI-driven innovation.
            </p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 max-w-md backdrop-blur-md"
          >
            <div className="flex items-center gap-2 mb-4 text-blue-400 font-mono text-xs uppercase tracking-widest">
              <Sparkles size={14} /> Impact Highlights
            </div>
            <ul className="space-y-3">
              {impactHighlights.slice(0, 3).map((h, i) => (
                <li key={i} className="text-sm text-gray-300 flex gap-3">
                  <span className="text-blue-500 font-bold">•</span>
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {resumeData.projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
            >
              <TiltCard className="w-full">
                <div className={`group relative rounded-3xl border transition-all duration-500 overflow-hidden ${
                  expandedIndex === index 
                  ? 'bg-white/5 border-blue-500/30' 
                  : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                }`}>
                  <button 
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    className="w-full text-left p-8 flex items-start justify-between gap-6"
                  >
                    <div className="flex gap-6">
                      <div className={`mt-1 p-3 rounded-2xl transition-colors ${
                        expandedIndex === index ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400'
                      }`}>
                        <Briefcase size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-blue-400/80 border border-white/5">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="p-2 rounded-full bg-white/5 text-blue-400 hover:bg-blue-500 hover:text-white transition-all"
                      >
                        <ExternalLink size={18} />
                      </button>
                      <div className="text-gray-500">
                        {expandedIndex === index ? <ChevronUp /> : <ChevronDown />}
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {expandedIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-8 pt-0 ml-20">
                          <ul className="space-y-4">
                            {project.bullets.map((bullet, i) => (
                              <motion.li 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="text-gray-400 leading-relaxed flex gap-3"
                              >
                                <span className="text-blue-500 shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
                                {bullet}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0a0a0f] border border-white/10 rounded-3xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-8 md:p-12 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono mb-6">
                  <Sparkles size={14} /> Project Spotlight
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.stack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-blue-400/80 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-mono text-gray-500 uppercase tracking-widest">Key Contributions</h4>
                <ul className="space-y-4">
                  {selectedProject.bullets.map((bullet, i) => (
                    <li key={i} className="text-gray-300 leading-relaxed flex gap-4">
                      <span className="text-blue-500 font-bold text-xl leading-none">0{i+1}</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
