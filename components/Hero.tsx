import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

export const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={APP_DATA.courts[0].image}
          className="w-full h-full object-cover scale-105"
        >
          <source src={APP_DATA.hero.videoUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-prime/80 via-prime/60 to-deep z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase mb-6 block"
          >
            Lages • Santa Catarina
          </motion.span>
          <h1 className="text-h1 lg:text-display text-white mb-6 leading-tight">
            O novo padrão de <br />excelência em <span className="text-gold italic">Padel</span>
          </h1>
          <p className="text-base lg:text-lg text-offwhite/70 mb-10 max-w-xl mx-auto font-medium leading-relaxed">
            {APP_DATA.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={APP_DATA.contact.bookingUrl}
              className="w-full sm:w-auto bg-vibrant hover:bg-vibrant-hover text-white px-10 h-[56px] flex items-center justify-center rounded-full text-sm font-bold shadow-lg shadow-vibrant/20 transition-all"
            >
              {APP_DATA.hero.ctaPrimary}
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${APP_DATA.contact.whatsapp}?text=Olá! Gostaria de agendar um horário na Prime Padel.`}
              className="w-full sm:w-auto border border-white/20 text-white hover:bg-white hover:text-prime px-10 h-[56px] flex items-center justify-center rounded-full text-sm font-bold transition-all backdrop-blur-sm"
            >
              {APP_DATA.hero.ctaSecondary}
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-gold/50"
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};
