import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Nexus Framework',
    category: 'Architecture',
    shortDesc: 'A hyper-scalable frontend architecture.',
    problem: 'Client struggled with severe performance bottlenecks in their legacy monolithic frontend.',
    approach: 'Implemented a micro-frontend architecture using Webpack Module Federation to isolated domains.',
    result: 'Reduced TTI (Time to Interactive) by 60% and improved team velocity.',
    color: 'from-accent-blue to-accent-neon'
  },
  {
    id: 2,
    title: 'Aura UI System',
    category: 'Design System',
    shortDesc: 'Premium component library for fintech.',
    problem: 'Inconsistent design language across 5 different consumer applications.',
    approach: 'Engineered a highly customizable, accessible React component library utilizing modern CSS variables and Tailwind.',
    result: 'Unified visual language and cut new feature development time in half.',
    color: 'from-accent-violet to-fuchsia-500'
  },
  {
    id: 3,
    title: 'Vanguard Trading',
    category: 'Web Application',
    shortDesc: 'Real-time crypto execution interface.',
    problem: 'Trader interface was lagging during high-volatility market events.',
    approach: 'Rewrote the order book rendering using Canvas and optimized WebSocket data parsing.',
    result: 'Maintained smooth 60fps rendering even at 10,000 updates/second.',
    color: 'from-gray-500 to-gray-300'
  }
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedProject = projects.find(p => p.id === selectedId);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative min-h-screen flex flex-col justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <span className="text-accent-blue font-semibold tracking-wider text-sm uppercase mb-2 block object-left">Case Studies</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">ENGINEERED <span className="text-gray-500">OUTCOMES</span></h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            onClick={() => setSelectedId(project.id)}
            className="surface-soft p-8 cursor-pointer group flex flex-col justify-between h-80 relative overflow-hidden will-change-transform"
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Glow effect on hover */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
            
            <div>
              <p className="text-xs text-gray-500 mb-2 font-mono uppercase tracking-widest">{project.category}</p>
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{project.shortDesc}</p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
              <span className="text-sm font-medium text-white/70 group-hover:text-accent-neon transition-colors duration-300">View Setup</span>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent-neon group-hover:text-black transition-colors duration-300">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 overflow-y-auto"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="surface-soft w-full max-w-3xl relative cursor-default will-change-transform my-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${selectedProject.color}`} />
              
              <div className="p-8 md:p-12">
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
                >
                  <X size={20} className="text-gray-400" />
                </button>

                <p className="text-sm text-accent-blue mb-2 font-mono uppercase tracking-widest">{selectedProject.category}</p>
                <h3 className="text-4xl md:text-5xl font-bold mb-8">{selectedProject.title}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Problem</h4>
                    <p className="text-white/80 leading-relaxed text-sm">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-accent-neon uppercase tracking-wider mb-3">Approach</h4>
                    <p className="text-white/80 leading-relaxed text-sm">{selectedProject.approach}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-accent-violet uppercase tracking-wider mb-3">Result</h4>
                    <p className="text-white/80 leading-relaxed text-sm">{selectedProject.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
