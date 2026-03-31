import { motion } from 'motion/react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../constants';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">Experiencia</h2>
          <h3 className="text-4xl font-bold tracking-tight">Trayectoria Profesional</h3>
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 border-l-2 border-indigo-500/30"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
              
              <div className="mb-2 flex flex-wrap justify-between items-center gap-2">
                <h4 className="text-2xl font-bold text-white">{exp.role}</h4>
                <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-bold border border-indigo-500/20">
                  {exp.period}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-slate-400 font-medium mb-6">
                <Briefcase size={16} />
                <span>{exp.company}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {exp.description.map((achievement, idx) => (
                  <div key={idx} className="flex gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <CheckCircle2 size={18} className="text-indigo-400 shrink-0 mt-1" />
                    <p className="text-slate-300 text-sm leading-relaxed">{achievement}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
