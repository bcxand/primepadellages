import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

export const Experience = () => {
  const experiences = [
    { title: 'Área Gourmet & Lounge', image: APP_DATA.courts[4].image },
    { title: 'Churrasco Prime', image: APP_DATA.courts[1].image },
    { title: 'Eventos Corporativos', image: APP_DATA.courts[3].image },
    { title: 'Padel + Vinho', image: APP_DATA.courts[0].image },
  ];

  return (
    <section id="experiencias" className="py-24 bg-offwhite text-prime">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
            >
              Lifestyle Prime
            </motion.span>
            <h2 className="text-h2 text-prime mb-4 leading-tight">
              Muito mais que jogar. <br /><span className="text-gold italic">É viver o padel.</span>
            </h2>
            <p className="text-prime/60 text-base max-w-xl">
              Na Prime, criamos o ambiente perfeito para o seu lifestyle. Do happy hour com amigos ao evento corporativo da sua empresa.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-prime/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-lg font-bold text-white">{exp.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
