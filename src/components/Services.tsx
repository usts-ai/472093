import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Voirie & Réseaux',
      description:
        'Aménagement de routes, réseaux d\'assainissement et éclairage public',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
      icon: '🛣️',
    },
    {
      title: 'Terrassement',
      description:
        'Préparation des terrains, déblaiement et remblaiement pour vos projets',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      icon: '🏗️',
    },
    {
      title: 'Aménagement Urbain',
      description:
        'Création d\'espaces publics, places et zones piétonnes',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      icon: '🏙️',
    },
    {
      title: 'Travaux Hydrauliques',
      description:
        'Installation de réseaux d\'eau potable et traitement des eaux',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      icon: '💧',
    },
    {
      title: 'Enrobés & Revêtements',
      description:
        'Pose de revêtements routiers et aménagement de parkings',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
      icon: '🛤️',
    },
    {
      title: 'Démolition',
      description:
        'Démolition sélective et déconstruction respectueuse de l\'environnement',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      icon: '🔨',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-gradient-to-b from-white to-[#F5F5F5]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mb-4">
            Nos Services
          </h2>
          <div className="w-24 h-1 bg-[#4A90E2] mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Une expertise complète pour tous vos projets de travaux publics
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 text-4xl">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#355E3B] mb-3 group-hover:text-[#4A90E2] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#7D7D7D] leading-relaxed">
                  {service.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 text-[#4A90E2] font-semibold flex items-center gap-2 group-hover:text-[#355E3B] transition-colors"
                >
                  En savoir plus
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
