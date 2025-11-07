import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white shadow-xl sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl md:text-3xl font-bold"
          >
            Gustave Rénovation
          </motion.div>

          <nav className="hidden md:flex space-x-8">
            {['Tableau de bord', 'Chantiers', 'Devis', 'Facturation', 'Rapports'].map((item, index) => (
              <motion.button
                key={item}
                whileHover={{ scale: 1.1, color: '#FFD700' }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="text-white hover:text-yellow-300 transition-colors duration-300 font-medium bg-transparent border-0"
              >
                {item}
              </motion.button>
            ))}
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block bg-white text-[#002D62] px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Mon Compte
          </motion.button>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden mt-4 space-y-3"
          >
            {['Tableau de bord', 'Chantiers', 'Devis', 'Facturation', 'Rapports'].map((item) => (
              <button
                key={item}
                className="block text-white hover:text-yellow-300 transition-colors duration-300 py-2 w-full text-left bg-transparent border-0"
              >
                {item}
              </button>
            ))}
            <button className="w-full bg-white text-[#002D62] px-6 py-2 rounded-full font-semibold mt-4">
              Mon Compte
            </button>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
