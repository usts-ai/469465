import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChantierCard from '../components/ChantierCard';

const Dashboard: React.FC = () => {
  const statsData = [
    { title: 'Chantiers actifs', value: '12', icon: '🏗️', trend: '+15%', trendUp: true },
    { title: 'Devis en attente', value: '8', icon: '📋', trend: '+5%', trendUp: true },
    { title: 'Chiffre d\'affaires', value: '450K€', icon: '💰', trend: '+22%', trendUp: true },
    { title: 'Marge moyenne', value: '28%', icon: '📊', trend: '-3%', trendUp: false }
  ];

  const chantiersData = [
    {
      title: 'Rénovation Immeuble Haussmannien',
      client: 'SCI Patrimoine',
      status: 'En cours',
      progress: 75,
      imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
      budget: '180K€',
      deadline: '15 Déc 2025'
    },
    {
      title: 'Extension Maison Individuelle',
      client: 'M. Dupont',
      status: 'En cours',
      progress: 45,
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
      budget: '85K€',
      deadline: '28 Jan 2026'
    },
    {
      title: 'Réfection Toiture Commerciale',
      client: 'SARL Mercure',
      status: 'En attente',
      progress: 20,
      imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80',
      budget: '120K€',
      deadline: '10 Fév 2026'
    },
    {
      title: 'Réhabilitation Bureau',
      client: 'Tech Solutions',
      status: 'Terminé',
      progress: 100,
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      budget: '95K€',
      deadline: '20 Nov 2025'
    }
  ];

  const revenueData = [
    { mois: 'Jan', revenus: 65000, depenses: 45000 },
    { mois: 'Fév', revenus: 72000, depenses: 48000 },
    { mois: 'Mar', revenus: 80000, depenses: 52000 },
    { mois: 'Avr', revenus: 78000, depenses: 51000 },
    { mois: 'Mai', revenus: 95000, depenses: 60000 },
    { mois: 'Juin', revenus: 110000, depenses: 70000 }
  ];

  const projectTypeData = [
    { name: 'Rénovation', value: 45, color: '#002D62' },
    { name: 'Extension', value: 25, color: '#00AEEF' },
    { name: 'Toiture', value: 20, color: '#7D7D7D' },
    { name: 'Autre', value: 10, color: '#4A90E2' }
  ];

  const alertsData = [
    { id: 1, type: 'warning', message: 'Chantier Haussmannien: Retard de livraison matériaux prévu', time: 'Il y a 2h' },
    { id: 2, type: 'success', message: 'Nouveau devis accepté: Rénovation Appartement Marais', time: 'Il y a 5h' },
    { id: 3, type: 'info', message: 'Réunion chantier Extension Dupont programmée demain 14h', time: 'Il y a 1j' }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'border-l-yellow-500 bg-yellow-50';
      case 'success': return 'border-l-green-500 bg-green-50';
      case 'info': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Tableau de Bord ERP
          </h1>
          <p className="text-gray-600 text-lg">
            Bienvenue sur votre plateforme de gestion centralisée
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statsData.map((stat, index) => (
            <StatCard key={stat.title} {...stat} delay={index * 0.1} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Évolution Financière</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="mois" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenus"
                  stroke="#00AEEF"
                  strokeWidth={3}
                  dot={{ fill: '#00AEEF', r: 5 }}
                  name="Revenus"
                />
                <Line
                  type="monotone"
                  dataKey="depenses"
                  stroke="#002D62"
                  strokeWidth={3}
                  dot={{ fill: '#002D62', r: 5 }}
                  name="Dépenses"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Répartition des Projets</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.name} ${entry.value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-[#002D62] mb-6">Chantiers Récents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {chantiersData.map((chantier, index) => (
              <ChantierCard key={chantier.title} {...chantier} delay={0.7 + index * 0.1} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-12"
        >
          <h2 className="text-2xl font-bold text-[#002D62] mb-6">Alertes et Notifications</h2>
          <div className="space-y-4">
            {alertsData.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className={`border-l-4 p-4 rounded-lg ${getAlertColor(alert.type)} transition-all duration-300`}
              >
                <div className="flex items-start">
                  <span className="text-2xl mr-3">{getAlertIcon(alert.type)}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{alert.message}</p>
                    <p className="text-sm text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="bg-gradient-to-br from-[#002D62] to-[#00AEEF] text-white rounded-2xl shadow-xl p-6 cursor-pointer"
          >
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-2">Nouveau Devis</h3>
            <p className="text-gray-200">Créer un nouveau devis pour un client</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="bg-gradient-to-br from-[#4A90E2] to-[#7D7D7D] text-white rounded-2xl shadow-xl p-6 cursor-pointer"
          >
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Rapports</h3>
            <p className="text-gray-200">Consulter les rapports de rentabilité</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] text-white rounded-2xl shadow-xl p-6 cursor-pointer"
          >
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">Équipe</h3>
            <p className="text-gray-200">Gérer les membres de l'équipe</p>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
