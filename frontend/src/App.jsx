import React from 'react';
import { useAuth } from './context/AuthContext';
import PesoForm from './components/PesoForm';
import HistorialPesos from './components/HistorialPesos';
import Header from './components/Header';
import './index.css';
import DashboardBento from './components/DashboardBento';
import TelegramVinculacion from './components/TelegramVinculacion';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-theme-background text-white flex items-center justify-center">
        <p className="text-xl animate-pulse text-theme-subtle">Cargando...</p>
      </div>
    );
  }

  return (
    <div className=" font-rubik min-h-screen bg-theme-background text-white px-6 py-10">
      {!user ? (
        <main className="space-y-6 text-center">
          <a href="http://localhost:3004/auth/google">
            <button className="bg-theme-primary hover:brightness-110 text-white font-semibold py-2 px-6 rounded-xl transition duration-300">
              Iniciar sesión con Google
            </button>
          </a>
          <a href="http://localhost:3004/auth/github">
            <button className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded-xl transition duration-300">
              Iniciar sesión con GitHub
            </button>
          </a>
        </main>
      ) : (
        <main className="h-full">
          <TelegramVinculacion />
          <DashboardBento />
        </main>
      )}
    </div>
  );
}

export default App;
