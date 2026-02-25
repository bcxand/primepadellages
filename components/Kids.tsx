import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

export const Kids = () => {
  return (
    <section id="kids" className="py-24 bg-white text-prime overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block">
              Formando Campeões
            </span>
            <h2 className="text-h2 mb-6 text-prime leading-tight">
              Prime Kids – O padel que forma <br /><span className="italic text-gold">campeões e amigos.</span>
            </h2>
            <p className="text-base text-prime/60 mb-8 leading-relaxed max-w-lg">
              Aulas de padel para crianças de 6 a 14 anos, com metodologia própria, professores especializados e ambiente 100% seguro.
            </p>
            
            <div className="space-y-3 mb-10">
              {[
                'Desenvolvimento motor e social',
                'Valores de disciplina e respeito',
                'Ambiente lúdico e monitorado'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-prime/70 font-medium text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {item}
                </div>
              ))}
            </div>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${APP_DATA.contact.whatsapp}`}
              className="inline-flex items-center justify-center bg-vibrant text-white px-10 py-4 rounded-full text-sm font-bold shadow-lg shadow-vibrant/20 transition-all hover:bg-vibrant-hover"
            >
              Saber mais sobre o Prime Kids
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={APP_DATA.kids.image}
                alt="Kids Padel"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gold rounded-full flex items-center justify-center text-center p-6 -rotate-12 shadow-xl border-4 border-white">
              <span className="text-prime font-black text-sm leading-tight">
                SEGURANÇA & DIVERSÃO
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
