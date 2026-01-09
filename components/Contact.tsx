
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-zinc-900/50 border border-white/10 rounded-[40px] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] text-emerald-500 mb-4 font-bold">Empieza hoy</h2>
              <h3 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-8">
                ¿Listo para el <span className="text-emerald-500 italic">siguiente nivel?</span>
              </h3>
              
              <div className="space-y-8 mt-12">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
                    <Mail size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30">Email de contacto</p>
                    <p className="text-lg font-display">info@imenarguez-ia.com</p>
                  </div>
                </motion.div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                    <MapPin size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30">Ubicación</p>
                    <p className="text-lg">Madrid | Presencia Global</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-4 font-bold">Nombre</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-white/10"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-4 font-bold">Empresa</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-white/10"
                    placeholder="Tu organización"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50 ml-4 font-bold">Tu consulta</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors resize-none placeholder:text-white/10"
                  placeholder="Cuéntanos sobre tu proyecto o necesidad de automatización..."
                ></textarea>
              </div>
              <button className="w-full group flex items-center justify-center gap-3 bg-emerald-500 text-black px-8 py-5 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] hover:bg-white transition-all duration-500 overflow-hidden relative">
                <span className="relative z-10 flex items-center gap-3">
                  Enviar Mensaje
                  <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
