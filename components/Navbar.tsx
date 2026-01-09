
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-black/20"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <span className="text-black font-bold text-lg">iM</span>
        </div>
        <span className="text-sm font-display font-bold tracking-tighter uppercase hidden sm:block">
          iMenarguez<span className="text-emerald-500">-IA</span> Solutions
        </span>
      </div>

      <div className="flex items-center gap-8">
        {['Inicio', 'Servicios', 'Clínicas', 'Contacto'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-colors"
          >
            {item}
          </a>
        ))}
        <button className="px-5 py-2 border border-emerald-500/30 bg-emerald-500/5 rounded-full text-[10px] uppercase tracking-widest hover:bg-emerald-500 hover:text-black transition-all duration-300">
          Agendar Cita
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
