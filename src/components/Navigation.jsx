import React from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const links = ['Projects', 'Services', 'About', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-2rem)] md:w-auto"
    >
      <div className="surface-soft backdrop-blur-md px-4 md:px-8 py-3 flex items-center justify-between md:justify-center gap-4 md:gap-8">
        <div className="text-xl font-bold tracking-tighter text-white mr-4">
          STEWIE<span className="text-accent-neon">.</span>
        </div>
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300 interactive"
            >
              {link}
            </a>
          ))}
        </div>
        <button className="btn-skeuo text-sm md:ml-4">
          Let's Talk
        </button>
      </div>
    </motion.nav>
  );
}
