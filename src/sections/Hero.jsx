import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const scaleText = useTransform(scrollYProgress, [0, 1], [1, 0.75]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const blurText = useTransform(scrollYProgress, [0, 0.5], ["blur(0px)", "blur(12px)"]);
  // Floating text pills for visual flair
  const techPills = ['React', 'Three.js', 'Framer', 'Tailwind', 'Node.js'];

  const [radius, setRadius] = useState(160);
  useEffect(() => {
    const handleResize = () => setRadius(window.innerWidth < 768 ? 120 : 160);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden w-full px-6"
    >
      {/* Subtle animated grid background for that "engineering" feel */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)'
        }}
      />

      {/* Background Ambient Glow */}
      <motion.div 
        style={{ y: yBg, opacity: opacityText }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between w-full mt-10 md:mt-0">
        
        {/* Text Content */}
        <motion.div 
          style={{ 
            y: yText,
            scale: scaleText,
            opacity: opacityText,
            filter: blurText
          }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex-1 z-20 will-change-transform"
        >
          <div className="inline-block px-4 py-1.5 mb-6 surface-soft rounded-full text-xs font-semibold tracking-wider text-accent-neon interactive">
            ENGINEERING EXPERIENCES
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] mb-6">
            BUILDING<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600">
              TOMORROW
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-md mb-8 font-light leading-relaxed">
            Not just another developer. I craft premium, tactile digital experiences that bridge the gap between design and deep engineering.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="btn-skeuo inline-flex items-center justify-center">View Work</a>
            <a href="#services" className="px-6 py-3 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 font-semibold interactive inline-flex items-center justify-center text-white">
              Expertise
            </a>
          </div>
        </motion.div>

        {/* 3D / Floating Skeuomorphic Object & Tech Pills */}
        <motion.div 
          className="flex-1 flex justify-center mt-16 md:mt-0 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Main floating card */}
          <motion.div 
            animate={{ 
              y: [-15, 15, -15],
              rotateX: [5, -5, 5],
              rotateY: [-5, 5, -5]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 6, 
              ease: "easeInOut" 
            }}
            className="w-64 h-80 surface-soft rounded-3xl relative z-20 flex flex-col items-center justify-center border-t border-l border-white/10 backdrop-blur-xl group cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Glowing core */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-neon to-accent-blue shadow-[0_0_40px_rgba(102,252,241,0.6)] group-hover:scale-110 group-hover:shadow-[0_0_60px_rgba(102,252,241,0.8)] transition-all duration-500" />
            
            {/* Reflective overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl pointer-events-none" />
          </motion.div>

          {/* Floating Tech Pills orbit effect */}
          {techPills.map((tech, i) => {
            // Distribute them in a circle around the center
            const angle = (i / techPills.length) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <motion.div
                key={tech}
                animate={{
                  y: [y, y - 10, y],
                  x: [x, x + 10, x],
                  rotate: [-5, 5, -5]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + (i % 3),
                  delay: i * 0.4,
                  ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 surface-soft px-4 py-2 rounded-full text-xs font-semibold text-gray-300 border border-white/5 z-30 shadow-elevated backdrop-blur-md cursor-pointer hover:text-accent-neon hover:border-accent-neon/50 transition-colors"
                style={{ 
                  marginTop: -16, 
                  marginLeft: -40 
                }}
              >
                {tech}
              </motion.div>
            )
          })}

          {/* Secondary abstract floating element */}
          <motion.div 
            animate={{ 
              y: [20, -20, 20],
              x: [-10, 10, -10]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 7, 
              ease: "easeInOut",
              delay: 1 
            }}
            className="absolute top-0 right-10 w-24 h-24 surface-soft rounded-full z-10 blur-[2px] opacity-60"
          />
          
        </motion.div>

      </div>
    </section>
  );
}
