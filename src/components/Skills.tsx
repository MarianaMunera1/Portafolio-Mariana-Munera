import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import {
  Code2,
  Database,
  Wrench,
  Users,
  Cpu,
  Layers,
  FileText,
  CheckCircle2,
  Terminal,
  Figma as FigmaIcon,
  GitBranch,
  Coffee
} from 'lucide-react';


export const Skills = () => {
  const technicalSkills = SKILLS.filter(s => s.category === 'Technical');
  const softSkills = SKILLS.filter(s => s.category === 'Soft');


  // Group technical skills for better organization
  const frontend = ['React', 'Figma'];
  const backend = ['Java', 'Spring Boot', 'Python', 'SQL'];
  const tools = ['Git', 'Toma de requisitos', 'Análisis de problemas', 'Documentación'];


  const getIcon = (name: string) => {
    switch (name) {
      case 'React': return <Layers className="text-sky-500" size={20} />;
      case 'Figma': return <FigmaIcon className="text-pink-500" size={20} />;
      case 'Java': return <Coffee className="text-orange-600" size={20} />;
      case 'Spring Boot': return <Cpu className="text-emerald-500" size={20} />;
      case 'Python': return <Terminal className="text-blue-500" size={20} />;
      case 'SQL': return <Database className="text-indigo-500" size={20} />;
      case 'Git': return <GitBranch className="text-orange-500" size={20} />;
      default: return <FileText className="text-slate-400" size={20} />;
    }
  };


  return (
    <section id="skills" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-6">Mis Competencias</h3>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Un balance entre habilidades técnicas sólidas y competencias interpersonales que me permiten entregar soluciones de alta calidad.
          </p>
        </div>


        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Frontend & Design */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-sky-50 text-sky-600 rounded-lg">
                    <Code2 size={24} />
                  </div>
                  <h4 className="text-xl font-bold">Frontend & Design</h4>
                </div>
                <div className="space-y-4">
                  {technicalSkills.filter(s => frontend.includes(s.name)).map(skill => (
                    <div key={skill.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-violet-200 transition-colors">
                      <div className="flex items-center gap-3">
                        {getIcon(skill.name)}
                        <span className="font-medium text-slate-700">{skill.name}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">Expert</span>
                    </div>
                  ))}
                </div>
              </motion.div>


              {/* Backend & Data */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Database size={24} />
                  </div>
                  <h4 className="text-xl font-bold">Backend & Data</h4>
                </div>
                <div className="space-y-4">
                  {technicalSkills.filter(s => backend.includes(s.name)).map(skill => (
                    <div key={skill.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-violet-200 transition-colors">
                      <div className="flex items-center gap-3">
                        {getIcon(skill.name)}
                        <span className="font-medium text-slate-700">{skill.name}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">Proficient</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>


            {/* Tools & Methodologies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-violet-50 text-violet-600 rounded-lg">
                  <Wrench size={24} />
                </div>
                <h4 className="text-xl font-bold">Herramientas & Metodologías</h4>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {technicalSkills.filter(s => tools.includes(s.name)).map(skill => (
                  <div key={skill.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    {getIcon(skill.name)}
                    <span className="font-medium text-slate-700">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>


          {/* Soft Skills Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-violet-600 p-8 md:p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-400/20 rounded-full -ml-12 -mb-12 blur-xl" />
           
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Users size={24} />
                </div>
                <h4 className="text-2xl font-bold">Habilidades Blandas</h4>
              </div>
             
              <div className="space-y-5">
                {softSkills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-violet-600 transition-all">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-lg font-medium text-violet-50">{skill.name}</span>
                  </motion.div>
                ))}
              </div>


              <div className="mt-12 p-6 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="text-sm italic text-violet-100 leading-relaxed">
                  "Me caracterizo por ser una persona responsable, creativa y adaptable, con facilidad para el trabajo en equipo y el aprendizaje continuo."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};





