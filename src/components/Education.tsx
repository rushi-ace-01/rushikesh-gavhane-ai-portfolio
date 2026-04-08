import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Education: React.FC = () => {
  const { education } = resumeData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="education" className="py-32 px-6 lg:px-24 bg-black/30 backdrop-blur-sm relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
            Academic <span className="text-blue-500">Foundation</span>
          </h2>
          <p className="text-gray-400 max-w-2xl">
            My educational background and specialized training in Data Analytics and Computer Science.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group p-10 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-blue-500/30 transition-all duration-500 backdrop-blur-sm relative"
            >
              <div className="absolute top-8 right-8 p-4 rounded-2xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                <GraduationCap size={24} />
              </div>
              
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {edu.institution}
                  </h3>
                  <p className="text-blue-500 font-mono text-sm uppercase tracking-widest">
                    {edu.degree}
                  </p>
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-gray-500 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-500" />
                    {edu.dates}
                  </div>
                  {edu.details && (
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs">
                        {edu.details}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
