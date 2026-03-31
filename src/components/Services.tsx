import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';


export const Services = () => {
  return (
    <section id="services" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4 font-mono">Servicios</h2>
          <h3 className="text-4xl font-bold mb-6">¿Cómo puedo aportar a tu equipo?</h3>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Me enfoco en el desarrollo de aplicaciones web funcionales, colaborando en todas las etapas del ciclo de vida del software con un fuerte enfoque en el frontend y el diseño.
          </p>
        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = (Icons as any)[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-2xl hover:shadow-violet-100 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center mb-6">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};



