import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';
import { ExternalLink } from 'lucide-react';

export const Courts = () => {
  return (
    <section id="quadras" className="py-24 bg-white text-prime">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
            >
              Infraestrutura
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-h2 text-prime leading-tight"
            >
              Quadras de Padrão <br /><span className="text-gold italic">World Padel Tour.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden md:block"
          >
            <a href={APP_DATA.contact.bookingUrl} className="text-prime/40 hover:text-gold transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
              Ver todas no Gripo <ExternalLink size={12} />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {APP_DATA.courts.map((court, index) => (
            <motion.div
              key={court.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl bg-offwhite border border-prime/5 ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className={`flex flex-col ${index === 0 ? 'lg:flex-row' : ''}`}>
                <div className={`relative overflow-hidden ${index === 0 ? 'lg:w-3/5 aspect-video lg:aspect-auto' : 'aspect-[16/10]'}`}>
                  <img
                    src={court.image}
                    alt={court.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-prime/20 to-transparent" />
                </div>
                
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index === 0 ? 'lg:w-2/5' : ''}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gold font-bold text-[10px] uppercase tracking-widest">
                      0{index + 1} • {court.id.toUpperCase()}
                    </span>
                    <div className="w-8 h-px bg-gold/30" />
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-prime mb-4">{court.name}</h3>
                  <p className="text-prime/60 text-sm mb-8 leading-relaxed">
                    {court.description}
                  </p>
                  
                  <div className="space-y-3 mb-10">
                    {court.specs?.map((spec, i) => (
                      <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-prime/40">
                        <div className="w-1 h-1 rounded-full bg-gold" />
                        {spec}
                      </div>
                    ))}
                  </div>
                  
                  <a
                    href={APP_DATA.contact.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-prime hover:text-gold font-bold text-[10px] uppercase tracking-widest transition-colors group/btn"
                  >
                    Reservar esta quadra
                    <ExternalLink size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
