import React from 'react';
import Cursor from './components/Cursor';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Services from './sections/Services';
import About from './sections/About';
import Contact from './sections/Contact';

function App() {
  return (
    <>
      <Cursor />
      <Navigation />
      
      <main className="relative z-10 font-sans">
        <Hero />
        <Projects />
        <Services />
        <About />
        <Contact />
      </main>
    </>
  );
}

export default App;
