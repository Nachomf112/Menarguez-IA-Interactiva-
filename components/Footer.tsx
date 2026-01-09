
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-emerald-500 rounded-sm" />
            <span className="font-display font-bold tracking-tighter uppercase text-sm">
              iMenarguez<span className="text-emerald-500">.IA</span>
            </span>
          </div>
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
            © 2024 iMenarguez-IA-Solutions. Impulsando la eficiencia del mañana.
          </p>
        </div>

        <div className="flex gap-12">
          {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
            <a key={social} href="#" className="text-[10px] uppercase tracking-widest text-white/40 hover:text-emerald-500 transition-colors">
              {social}
            </a>
          ))}
        </div>

        <div className="flex gap-8">
          <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Aviso Legal</a>
          <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
