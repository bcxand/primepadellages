import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';
import { Calendar } from 'lucide-react';

export const Teachers = () => {
  return (
    <section id="professores" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Nossa Equipe
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-h2 text-white leading-tight"
          >
            Aprenda com quem já vive o padel <br /><span className="text-gold italic">no mais alto nível.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-4xl mx-auto">
          {APP_DATA.teachers.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-prime/10">
                {teacher.wistiaId ? (
                  <div className="w-full h-full">
                    <div 
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ 
                        __html: `
                          <wistia-player media-id="${teacher.wistiaId}" aspect="${teacher.aspect}"></wistia-player>
                        `
                      }}
                    />
                  </div>
                ) : (
                  <>
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-prime/80 via-transparent to-transparent opacity-40" />
                  </>
                )}
              </div>
              <div className="text-center">
                <span className="text-gold font-bold text-[10px] uppercase tracking-widest mb-1 block">
                  {teacher.role}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{teacher.name}</h3>
                <p className="text-offwhite/40 text-xs mb-6 max-w-[280px] mx-auto leading-relaxed">
                  {teacher.bio}
                </p>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://wa.me/${teacher.whatsapp || APP_DATA.contact.whatsapp}?text=Olá! Gostaria de agendar uma aula com o professor ${teacher.name.split(' ')[0]}.`}
                  className="inline-flex items-center gap-2 text-white hover:text-gold text-xs font-bold transition-colors"
                >
                  <Calendar size={14} className="text-gold" />
                  Agendar aula
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
