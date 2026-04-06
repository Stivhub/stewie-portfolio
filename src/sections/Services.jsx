import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Code2, Smartphone, Search, Film } from 'lucide-react';

const services = [
  {
    icon: <Code2 size={24} />,
    title: 'Web Engineering',
    desc: 'Performant, scalable, and visually stunning web applications built with modern architectures.'
  },
  {
    icon: <Smartphone size={24} />,
    title: 'App Development',
    desc: 'Cross-platform mobile experiences that feel native and fast.'
  },
  {
    icon: <Search size={24} />,
    title: 'Technical SEO',
    desc: 'Deep optimization ensuring discoverability without compromising performance or UI.'
  },
  {
    icon: <Film size={24} />,
    title: 'Motion & Video',
    desc: 'High-end video editing and motion graphics to tell your digital story.'
  }
];

function ServiceCard({ service }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className="relative group surface-soft p-8 h-full flex flex-col justify-start overflow-hidden interactive cursor-default border-transparent hover:border-white/10"
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight effect on hover */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              rgba(102, 252, 241, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="w-14 h-14 rounded-2xl bg-dark-900 border border-white/5 flex items-center justify-center mb-6 shadow-inner-dark text-accent-neon group-hover:scale-110 transition-transform duration-300">
        {service.icon}
      </div>
      
      <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
      <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed text-sm">
        {service.desc}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto relative min-h-screen flex flex-col justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16 md:w-2/3"
      >
        <span className="text-accent-blue font-semibold tracking-wider text-sm uppercase mb-2 block object-left">Capabilities</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">ARCHITECTING <span className="text-gray-500">SOLUTIONS</span></h2>
        <p className="text-gray-400 text-lg">
          I don't just write code. I provide full-spectrum digital engineering, from the database architecture to the final pixel on the screen.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.1 }}
            className="h-full"
          >
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
