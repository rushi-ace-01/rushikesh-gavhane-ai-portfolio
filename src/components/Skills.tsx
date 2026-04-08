import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, Globe, Layers, Layout, Terminal, Zap } from 'lucide-react';
import resumeData from '../data/resume.json';
import { TiltCard } from './TiltCard';

const iconMap: Record<string, any> = {
  'Programming': Terminal,
  'AI / LLMs': Cpu,
  'Vector Databases': Database,
  'Backend & APIs': Layers,
  'Web Scraping': Globe,
  'DevOps / Deployment': Zap,
  'ML Frameworks': Code2,
  'AI Tools': Layout,
};

export const Skills: React.FC = () => {
  const { skills } = resumeData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
  };

  return (
    <section id="skills" className="py-32 px-6 lg:px-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
            Technical <span className="text-blue-500">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical capabilities across the AI and software engineering landscape.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {Object.entries(skills).map(([category, items], index) => {
            const Icon = iconMap[category] || Code2;
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
              >
                <TiltCard>
                  <div className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-blue-500/30 transition-all duration-500 backdrop-blur-sm h-full">
                    <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 text-blue-500 w-fit group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, i) => (
                        <span key={i} className="text-xs font-mono text-gray-500 group-hover:text-gray-300 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
};
