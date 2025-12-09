import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const stats = [
    { number: '15+', label: 'Années d\'expérience' },
    { number: '200+', label: 'Projets réalisés' },
    { number: '50+', label: 'Clients satisfaits' },
    { number: '2', label: 'Régions d\'intervention' },
  ];

  return (
    <section
      id="apropos"
      className="py-20 sm:py-24 bg-gradient-to-b from-white to-[#F5F5F5]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mb-6">
              À Propos de Nous
            </h2>
            <div className="w-24 h-1 bg-[#4A90E2] mb-6" />
            <p className="text-lg text-[#7D7D7D] mb-6 leading-relaxed">
              Forte de plus de 15 ans d'expérience, notre entreprise est
              spécialisée dans les travaux publics en Martinique et en
              Guadeloupe. Nous mettons notre expertise au service de vos projets
              d'aménagement, de construction et de rénovation.
            </p>
            <p className="text-lg text-[#7D7D7D] mb-6 leading-relaxed">
              Notre équipe de professionnels qualifiés s'engage à respecter les
              délais, les budgets et les normes de qualité les plus strictes.
              Nous sommes fiers de contribuer au développement des Antilles
              françaises.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#4A90E2] rounded-full" />
                <span className="text-[#7D7D7D] font-medium">
                  Certification Qualité
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#4A90E2] rounded-full" />
                <span className="text-[#7D7D7D] font-medium">
                  Respect de l'environnement
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#4A90E2] rounded-full" />
                <span className="text-[#7D7D7D] font-medium">
                  Équipe locale
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
                alt="Équipe travaux publics"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/60 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl"
            >
              <div className="text-3xl font-bold text-[#4A90E2] mb-2">
                15+
              </div>
              <div className="text-[#7D7D7D] font-medium">
                Années d'expertise
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A90E2] mb-2">
                {stat.number}
              </div>
              <div className="text-[#7D7D7D] font-medium text-sm sm:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
