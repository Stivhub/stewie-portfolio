import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto relative">
      <div className="surface-soft p-10 md:p-20 border-l border-t border-white/10 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-violet/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
            <span className="text-gray-500 font-light italic">"A developer who doesn’t just build websites — </span>
            <br />
            but engineers experiences."
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            <div>
              <p className="text-gray-300 leading-relaxed font-light mb-6">
                I operate at the intersection of aesthetic design and robust system architecture. My work focuses on removing friction, ensuring blazing fast performance, and leaving a lasting "wow" impression.
              </p>
              <p className="text-gray-300 leading-relaxed font-light">
                No templates. No bloated codebases. Just pure, precise engineering.
              </p>
            </div>
            
            <div className="flex flex-col gap-6 font-mono text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-500">EXPERTISE</span>
                <span className="text-accent-neon font-semibold text-right">React, TypeScript, Three.js</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-500">Styling</span>
                <span className="text-white font-semibold text-right">Tailwind, Framer Motion, GSAP</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-500">Backend</span>
                <span className="text-white font-semibold text-right">Node, Postgres, Serverless</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
