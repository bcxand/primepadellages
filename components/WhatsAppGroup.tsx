import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { APP_DATA } from '../constants';

export const WhatsAppGroup = () => {
  return (
    <section className="py-24 bg-prime relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-vibrant rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-12 relative z-10">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block"
            >
              Comunidade Prime
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-h2 text-white mb-6 leading-tight"
            >
              Participe do nosso grupo de <br />
              <span className="text-gold italic">WhatsApp e fique por dentro.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-offwhite/60 text-base mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Receba avisos de novos horários, eventos exclusivos, clínicas e promoções em primeira mão diretamente no seu celular.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="shrink-0"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={APP_DATA.contact.groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-vibrant hover:bg-vibrant-hover text-white px-12 py-6 rounded-full text-lg font-bold shadow-2xl shadow-vibrant/40 transition-all group"
            >
              <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
              Entrar no Grupo
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
