import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Aménagement de la Place Centrale',
      location: 'Fort-de-France, Martinique',
      description:
        'Réaménagement complet d\'une place publique avec création d\'espaces verts et installation d\'éclairage LED',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      category: 'Aménagement Urbain',
    },
    {
      title: 'Réseau d\'Assainissement',
      location: 'Pointe-à-Pitre, Guadeloupe',
      description:
        'Installation d\'un nouveau réseau d\'assainissement sur 5 km avec station de traitement',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      category: 'Voirie & Réseaux',
    },
    {
      title: 'Route Côtière',
      location: 'Le Carbet, Martinique',
      description:
        'Construction d\'une route côtière de 8 km avec protection contre l\'érosion marine',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
      category: 'Voirie',
    },
    {
      title: 'Parking Public Moderne',
      location: 'Basse-Terre, Guadeloupe',
      description:
        'Création d\'un parking de 200 places avec revêtement drainant et éclairage solaire',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      category: 'Enrobés',
    },
  ];

  return (
    <section
      id="realisations"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#F5F5F5] to-white"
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
            Nos Réalisations
          </h2>
          <div className="w-24 h-1 bg-[#4A90E2] mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Découvrez nos projets récents réalisés en Martinique et Guadeloupe
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/90 via-[#355E3B]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="inline-block bg-[#4A90E2] px-3 py-1 rounded-full text-sm font-semibold mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/90 flex items-center gap-2">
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
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {project.location}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[#7D7D7D] leading-relaxed mb-4">
                  {project.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-[#4A90E2] font-semibold flex items-center gap-2 hover:text-[#355E3B] transition-colors"
                >
                  Voir le projet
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
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#4A90E2] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#355E3B] transition-all duration-300 shadow-lg"
          >
            Voir toutes nos réalisations
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
