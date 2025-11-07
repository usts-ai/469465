import React from 'react';
import { motion } from 'framer-motion';

interface ChantierCardProps {
  title: string;
  client: string;
  status: string;
  progress: number;
  imageUrl: string;
  budget: string;
  deadline: string;
  delay?: number;
}

const ChantierCard: React.FC<ChantierCardProps> = ({
  title,
  client,
  status,
  progress,
  imageUrl,
  budget,
  deadline,
  delay = 0
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours':
        return 'bg-blue-500';
      case 'Terminé':
        return 'bg-green-500';
      case 'En attente':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-4 right-4 ${getStatusColor(status)} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
          {status}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#002D62] mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">Client: {client}</p>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progression</span>
            <span className="font-semibold text-[#002D62]">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
              className="bg-gradient-to-r from-[#00AEEF] to-[#002D62] h-full rounded-full"
            />
          </div>
        </div>

        <div className="flex justify-between text-sm">
          <div>
            <p className="text-gray-500">Budget</p>
            <p className="font-semibold text-[#002D62]">{budget}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500">Échéance</p>
            <p className="font-semibold text-[#002D62]">{deadline}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChantierCard;
