import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Star, Zap, Sparkles } from 'lucide-react';
import resumeData from '../data/resume.json';
import { TiltCard } from './TiltCard';

export const Achievements: React.FC = () => {
  const { extra } = resumeData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
  };

  return (
    <section id="achievements" className="py-32 px-6 lg:px-24 bg-black/50 backdrop-blur-sm relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
            Key <span className="text-blue-500">Achievements</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Recognitions and special projects that highlight my commitment to innovation and excellence.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {extra.map((achievement, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
            >
              <TiltCard>
                <div className="group p-12 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-blue-500/30 transition-all duration-500 backdrop-blur-sm relative overflow-hidden h-full">
                  <div className="absolute top-0 right-0 p-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
                    <Trophy size={120} />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="mb-8 p-4 rounded-2xl bg-blue-500/10 text-blue-500 w-fit group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                      {index === 0 ? <Award size={32} /> : <Sparkles size={32} />}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                      {achievement.title}
                    </h3>
                    
                    <p className="text-gray-400 text-lg leading-relaxed">
                      {achievement.content}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 blur-[100px] rounded-full -z-10" />
    </section>
  );
};
