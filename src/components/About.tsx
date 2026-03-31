import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, SKILLS } from '../constants';
import { CheckCircle2 } from 'lucide-react';


export const About = () => {
  return (
    <section id="about" className="section-padding bg-violet-50/50 relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-violet-200/20 rounded-full blur-3xl" />
     
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4 font-mono"
          >
            Sobre Mí
          </motion.h2>
         
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-10 leading-tight"
          >
            Ingeniera de Sistemas en formación con enfoque <span className="text-violet-600 italic">Fullstack</span>
          </motion.h3>
         
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {PERSONAL_INFO.summary}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white rounded-2xl border border-violet-100 shadow-sm italic"
            >
              Me caracterizo por ser una persona responsable, creativa y adaptable, con facilidad para el trabajo en equipo y el aprendizaje continuo. Actualmente curso el noveno semestre de Ingeniería de Sistemas.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};



