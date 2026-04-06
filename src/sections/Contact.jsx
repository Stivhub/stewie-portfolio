import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("New Project Inquiry from " + (name || 'Website Visitor'));
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`);
    window.location.href = `mailto:abhimanyuacharya69@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto relative min-h-[80vh] flex flex-col justify-center mb-20">
      
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black tracking-tighter mb-4"
        >
          INITIATE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-violet">SEQUENCE</span>
        </motion.h2>
        <p className="text-gray-400">Ready to build something exceptional? Let's discuss your project.</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="surface-soft p-8 md:p-12"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-2 group">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Name</label>
            <input 
              type="text" 
              className="w-full bg-dark-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-dark-900 shadow-inner-dark transition-all duration-300"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2 group">
             <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Email</label>
            <input 
              type="email" 
              className="w-full bg-dark-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-dark-900 shadow-inner-dark transition-all duration-300"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        
        <div className="space-y-2 mb-10">
           <label className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Project Details</label>
          <textarea 
            rows="4"
            className="w-full bg-dark-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-dark-900 shadow-inner-dark transition-all duration-300 resize-none"
            placeholder="Tell me about the vision..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn-skeuo w-full py-4 text-sm tracking-widest uppercase flex items-center justify-center gap-2 group">
          <span>Transmit Message</span>
          <div className="w-2 h-2 rounded-full bg-accent-neon group-hover:animate-pulse" />
        </button>
      </motion.form>
      
      <div className="mt-20 text-center flex flex-col items-center">
        <div className="w-px h-16 bg-gradient-to-b from-white/10 to-transparent mb-8" />
        <p className="text-sm font-mono text-gray-600 uppercase tracking-widest">© 2026 STEWIE. ALL RIGHTS RESERVED.</p>
      </div>

    </section>
  );
}
