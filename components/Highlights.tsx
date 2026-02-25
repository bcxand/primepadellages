import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { APP_DATA } from '../constants';
import { cn } from '../lib/utils';

export const Highlights = () => {
  return (
    <section className="py-20 bg-deep relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-12">
        <div className="mb-12">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Diferenciais Prime
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-black text-white leading-tight"
          >
            A estrutura que o seu <br />
            <span className="text-gold italic">jogo merece.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main Feature - Large */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-7 md:row-span-2 relative group rounded-2xl overflow-hidden bg-dark border border-white/5"
          >
            <img 
              src={APP_DATA.courts[0].image} 
              alt="Quadras" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />
            <div className="relative h-full p-8 flex flex-col justify-end">
              <div className="w-12 h-12 rounded-xl bg-gold/20 backdrop-blur-sm flex items-center justify-center text-gold mb-4">
                <Icons.Trophy size={24} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">5 Quadras Padrão Internacional</h3>
              <p className="text-offwhite/60 text-sm max-w-sm">
                Piso de alta performance, medidas oficiais e iluminação LED de última geração.
              </p>
            </div>
          </motion.div>

          {/* Kids Space - Medium */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 relative group rounded-2xl overflow-hidden bg-vibrant/5 border border-vibrant/10"
          >
            <div className="p-6 h-full flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-vibrant/10 flex items-center justify-center text-vibrant mb-4">
                <Icons.Baby size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Espaço Kids Monitorado</h3>
              <p className="text-offwhite/50 text-xs">
                Segurança total para seus filhos enquanto você foca no seu jogo.
              </p>
            </div>
          </motion.div>

          {/* Gourmet - Medium */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5 relative group rounded-2xl overflow-hidden bg-gold/5 border border-gold/10"
          >
            <div className="p-6 h-full flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mb-4">
                <Icons.Utensils size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Área Gourmet & Bar</h3>
              <p className="text-offwhite/50 text-xs">
                O melhor pós-jogo de Lages. Churrasqueiras e ambiente perfeito.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
