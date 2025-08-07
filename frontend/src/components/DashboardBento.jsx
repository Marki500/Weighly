import React from 'react';
import { motion } from 'framer-motion';
import PesoActual from './PesoActual';
import Tendencia from './Tendencia';
import GraficaPeso from './GraficaPeso';
import HistorialPesos from './HistorialPesos';
import { useAuth } from '../context/AuthContext';

// Animación base con variación de delay
const getCardAnimation = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

const DashboardBento = () => {
  const { user } = useAuth();
  return (
    
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-rows-3 gap-6 h-[90vh]">
      
      {/* Fila 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
        {/* A: Usuario */}
        <motion.div {...getCardAnimation(0)} className="h-full">
          <div className="bg-theme-box text-white rounded-xl p-4 shadow-md h-full flex flex-col justify-center">
            <h2 className="text-sm font-semibold text-theme-primary mb-1">👤 Usuario</h2>
            <p className="text-white font-medium">{user?.name || 'Nombre de usuario'}</p>
            <p className="text-theme-subtle text-sm">{user?.email || 'Correo electrónico'}</p>
          </div>
        </motion.div>

        {/* B: Peso actual */}
        <motion.div {...getCardAnimation(0.1)} className="h-full">
          <PesoActual />
        </motion.div>

        {/* C: Tendencia */}
        <motion.div {...getCardAnimation(0.2)} className="h-full">
          <Tendencia />
        </motion.div>
      </div>

      {/* Fila 2: Gráfica */}
      <motion.div {...getCardAnimation(0.3)} className="h-full">
        <GraficaPeso />
      </motion.div>

      {/* Fila 3: Historial */}
      <motion.div {...getCardAnimation(0.4)} className="h-full">
        <HistorialPesos />
      </motion.div>
    </div>
  );
};

export default DashboardBento;
