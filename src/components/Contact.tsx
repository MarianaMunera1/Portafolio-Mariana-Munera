import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, Linkedin, CheckCircle2, ArrowUpRight, Github } from 'lucide-react';


export const Contact = () => null; // Empty component as it's now in Footer


export const Footer = () => {
  const currentYear = new Date().getFullYear();


  return (
    <footer id="contact" className="relative bg-slate-900 pt-24 pb-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] translate-y-1/2" />


      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Side: Call to Action */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-violet-400 font-mono font-bold tracking-widest uppercase text-sm mb-4">
                ¿Hablamos?
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                ¿Tienes un proyecto en mente? <br />
              </h3>
             
              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-violet-600/20"
                >
                  Enviar un correo <ArrowUpRight size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold flex items-center gap-2 transition-all"
                >
                  LinkedIn <Linkedin size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold flex items-center gap-2 transition-all"
                >
                  GitHub <Github size={20} />
                </a>
              </div>
            </motion.div>
          </div>


          {/* Right Side: Contact Info Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <h4 className="text-white font-bold mb-2">Email</h4>
              <p className="text-slate-400 text-sm break-all">{PERSONAL_INFO.email}</p>
            </div>


            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <h4 className="text-white font-bold mb-2">Teléfono</h4>
              <p className="text-slate-400 text-sm">{PERSONAL_INFO.phone}</p>
            </div>


            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <h4 className="text-white font-bold mb-2">Ubicación</h4>
              <p className="text-slate-400 text-sm">{PERSONAL_INFO.location}</p>
            </div>


            <div className="p-8 rounded-3xl bg-violet-600/10 border border-violet-500/20 backdrop-blur-sm">
              <h4 className="text-white font-bold mb-4">Idiomas</h4>
              <div className="space-y-2">
                {PERSONAL_INFO.languages.map(lang => (
                  <div key={lang} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle2 size={14} className="text-violet-400" />
                    {lang}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Mariana Munera
            </span>
            <p className="text-slate-500 text-xs">
              Ingeniera de Sistemas en formación
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-all">
              <Linkedin size={18} />
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-all">
              <Github size={18} />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};





