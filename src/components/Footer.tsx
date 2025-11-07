import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: 'L' },
    { name: 'Facebook', icon: 'F' },
    { name: 'Twitter', icon: 'T' },
    { name: 'Instagram', icon: 'I' }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#333333] to-[#002D62] text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold mb-4"
            >
              Gustave Rénovation
            </motion.h3>
            <p className="text-gray-300">
              Votre partenaire de confiance pour tous vos projets de rénovation de bâtiments.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              {['Accueil', 'Services', 'Projets', 'Contact'].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5, color: '#00AEEF' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <button className="text-gray-300 hover:text-[#00AEEF] transition-colors bg-transparent border-0 text-left">
                    {item}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📞 +33 1 23 45 67 89</li>
              <li>✉️ contact@gustave-renovation.fr</li>
              <li>📍 Paris, France</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-10 h-10 bg-[#00AEEF] rounded-full flex items-center justify-center font-bold hover:bg-white hover:text-[#002D62] transition-all duration-300 shadow-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-600 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2025 Gustave Rénovation. Tous droits réservés.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <motion.button
              whileHover={{ color: '#00AEEF' }}
              className="hover:text-[#00AEEF] transition-colors bg-transparent border-0"
            >
              Mentions légales
            </motion.button>
            <motion.button
              whileHover={{ color: '#00AEEF' }}
              className="hover:text-[#00AEEF] transition-colors bg-transparent border-0"
            >
              Politique de confidentialité
            </motion.button>
            <motion.button
              whileHover={{ color: '#00AEEF' }}
              className="hover:text-[#00AEEF] transition-colors bg-transparent border-0"
            >
              CGU
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
