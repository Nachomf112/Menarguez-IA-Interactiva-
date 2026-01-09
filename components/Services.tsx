
import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, Database, Search } from 'lucide-react';

const services = [
  {
    icon: <Bot size={24} />,
    title: "Agentes de IA Proactivos",
    desc: "Sistemas conversacionales que gestionan citas, atención al cliente y ventas 24/7 con lenguaje natural."
  },
  {
    icon: <Zap size={24} />,
    title: "Workflow Automation",
    desc: "Conectamos todas tus herramientas para que la información fluya sin intervención humana."
  },
  {
    icon: <Database size={24} />,
    title: "Análisis Predictivo",
    desc: "Utilizamos tus datos para predecir tendencias de pacientes y necesidades de inventario."
  },
  {
    icon: <Search size={24} />,
    title: "Auditoría de Procesos",
    desc: "Identificamos cuellos de botella y diseñamos la arquitectura técnica de tu transformación."
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-32 px-8 bg-zinc-950/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-xs uppercase tracking-[0.4em] text-emerald-500 mb-4">Nuestra Experiencia</h2>
            <h3 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
              Ingeniería de datos aplicada al <span className="italic font-light">crecimiento</span>
            </h3>
          </div>
          <p className="text-white/40 max-w-sm text-sm">
            No instalamos software. Creamos soluciones a medida que se integran en el ADN de tu organización.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-emerald-500/50 hover:bg-emerald-500/[0.02] transition-all group"
            >
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
