
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ClipboardCheck, Users, ShieldCheck } from 'lucide-react';

const ClinicFocus: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 1]);

  return (
    <section id="clínicas" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div style={{ scale }}>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-emerald-900/20 border border-white/10">
              <img
                src="https://picsum.photos/id/447/800/1000"
                alt="Modern Clinic"
                className="w-full h-full object-cover mix-blend-overlay opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-1 bg-emerald-500" />
                  <span className="text-xs uppercase tracking-widest">Case Study: Clínica Aurea</span>
                </div>
                <p className="text-2xl font-display font-medium leading-tight">
                  "Reducimos el tiempo de gestión de citas en un 85% usando IA generativa."
                </p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] text-emerald-500 mb-4">Especialización Médica</h2>
              <h3 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                El consultorio digital del futuro
              </h3>
              <p className="text-white/50 leading-relaxed">
                Entendemos que la salud requiere un trato humano impecable. Nuestras automatizaciones no reemplazan a tu personal, lo liberan de la burocracia para que puedan cuidar de sus pacientes.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  icon: <ClipboardCheck className="text-emerald-500" />,
                  title: "Triaje Automatizado",
                  desc: "Clasificación inteligente de consultas antes de la primera visita."
                },
                {
                  icon: <Users className="text-emerald-500" />,
                  title: "Gestión de Pacientes (CRM)",
                  desc: "Seguimiento post-tratamiento automático y fidelización."
                },
                {
                  icon: <ShieldCheck className="text-emerald-500" />,
                  title: "Cumplimiento RGPD",
                  desc: "Sistemas seguros y encriptados bajo normativa europea."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicFocus;
