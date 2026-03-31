import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { ArrowRight, Linkedin, Mail, Download, Code, Terminal, Github } from 'lucide-react';


export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };


  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };


  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-slate-50">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"
        />
      </div>


      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            Disponible para nuevos retos
          </motion.div>
         
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Desarrollo de <span className="text-violet-500">Software</span> Fullstack
          </motion.h1>
         
          <motion.p variants={itemVariants} className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            {PERSONAL_INFO.role}. Enfocada en el desarrollo frontend con React, diseño de interfaces en Figma y construcción de soluciones backend con Java y Spring Boot.
          </motion.p>


          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-slate-200"
            >
              Hablemos <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="/CV_Mariana_Munera.pdf"
              download="CV_Mariana_Munera.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold flex items-center gap-2 shadow-sm"
            >
              Descargar CV <Download size={18} />
            </motion.a>
          </motion.div>


          <motion.div variants={itemVariants} className="flex items-center gap-6 text-slate-400">
            <motion.a
              whileHover={{ y: -5, color: '#8b5cf6' }}
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a
              whileHover={{ y: -5, color: '#8b5cf6' }}
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              whileHover={{ y: -5, color: '#8b5cf6' }}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="transition-colors"
            >
              <Mail size={24} />
            </motion.a>
          </motion.div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative hidden md:block"
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 1, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
          >
             <img
              src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800&h=800"
              alt="Programming and Code"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
         
          {/* Decorative cards */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl z-20 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-violet-100 text-violet-600 rounded-lg"><Code size={20} /></div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tech Stack</div>
                <div className="text-sm font-bold">React & Java</div>
              </div>
            </div>
          </motion.div>


          <motion.div
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl z-20 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Terminal size={20} /></div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Experience</div>
                <div className="text-sm font-bold">Fullstack Dev</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};



