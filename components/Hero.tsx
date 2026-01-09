
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="inicio" className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 blur-[120px] rounded-full" />
      </motion.div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs sm:text-sm uppercase tracking-[0.4em] text-emerald-500 font-medium mb-6"
        >
          El futuro de la gestión empresarial
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8"
        >
          AUTOMATIZACIÓN. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-700">REVOLUCIONADA.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
        >
          <p className="text-white/40 max-w-sm text-sm sm:text-base font-light leading-relaxed text-center sm:text-left">
            Diseñamos ecosistemas de IA que eliminan la carga operativa en clínicas y corporaciones, permitiendo que tu equipo se enfoque en lo que importa.
          </p>
          <div className="h-px w-12 bg-white/20 hidden sm:block" />
          <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-emerald-500 transition-all duration-300">
            Descubrir Soluciones
            <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] text-white/30">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
