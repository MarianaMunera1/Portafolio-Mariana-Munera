import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Contact, Footer } from './components/Contact';
import Experience from './components/Experience';


export default function App() {
  return (
    <div className="min-h-screen selection:bg-violet-100 selection:text-violet-900 scroll-smooth">
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
      </motion.main>
      <Footer />
    </div>
  );
}







