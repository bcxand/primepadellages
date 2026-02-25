import React from 'react';
import { APP_DATA } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-deep border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img 
                src={APP_DATA.hero.logoUrl} 
                alt="Prime Padel" 
                className="h-20 w-20 rounded-full object-cover border-2 border-gold/20"
              />
            </div>
            <p className="text-offwhite/20 text-xs max-w-sm leading-relaxed">
              O novo padrão de excelência em padel da Serra Catarinense. 
              Muito mais que jogar, é viver uma experiência Prime.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Links Rápidos</h4>
            <ul className="space-y-3">
              {APP_DATA.navigation.slice(0, 4).map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-offwhite/40 hover:text-gold transition-colors text-xs">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-offwhite/40 hover:text-gold transition-colors text-xs">Privacidade</a></li>
              <li><a href="#" className="text-offwhite/40 hover:text-gold transition-colors text-xs">Termos de Uso</a></li>
              <li><a href="#" className="text-offwhite/40 hover:text-gold transition-colors text-xs">LGPD</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-offwhite/20 text-[10px] uppercase tracking-widest">
            © 2026 Prime Padel Lages. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-8">
            <a href={APP_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-offwhite/20 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Instagram</a>
            <a href="#" className="text-offwhite/20 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Facebook</a>
            <a href={`https://wa.me/${APP_DATA.contact.whatsapp}`} className="text-offwhite/20 hover:text-white transition-colors text-[10px] uppercase tracking-widest">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
