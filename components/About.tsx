import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

export const About = () => {
  return (
    <section id="sobre" className="py-24 bg-offwhite text-prime relative">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 text-prime mb-6">
              Prime Padel. <span className="text-gold">Onde o esporte encontra o estilo de vida.</span>
            </h2>
            <div className="space-y-4 text-prime/70 text-base leading-relaxed">
              <p>
                Na Prime Padel, cada detalhe foi pensado para quem não abre mão de qualidade, conforto e convivência. Inaugurado em 2025, somos o primeiro complexo premium de padel da Serra Catarinense.
              </p>
              <p>
                Com 5 quadras de padrão internacional, área gourmet completa, espaço kids seguro e professores de alto nível, criamos um ambiente onde esporte, família e amizade andam juntos.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { label: 'Excelência', desc: 'Padrão internacional' },
                { label: 'Segurança', desc: 'Monitoramento 24h' },
                { label: 'Convivência', desc: 'Área gourmet' },
                { label: 'Sustentabilidade', desc: 'Eco-friendly' },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-gold/30 pl-4">
                  <h4 className="text-prime font-bold text-sm">{item.label}</h4>
                  <p className="text-prime/40 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden"
          >
            <img
              src={APP_DATA.courts[0].image}
              alt="Prime Padel Lifestyle"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-prime/20 mix-blend-multiply" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
