import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const PesoActual = () => {
  const { user } = useAuth();
  const [peso, setPeso] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPesos = async () => {
      try {
        const res = await fetch(`http://localhost:3004/api/pesos?user_id=${user.id}`, {
          credentials: 'include',
        });
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const ordenados = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
          setPeso(parseFloat(ordenados[0].weight));
        }
      } catch (err) {
        console.error('Error obteniendo el peso actual:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPesos();
  }, [user.id]);

  return (
    <div className="bg-theme-box text-white rounded-xl p-4 shadow-md flex flex-col justify-center items-center h-full">
      <h2 className="text-sm font-semibold text-theme-primary mb-1">⚖️ Peso actual</h2>
      {loading ? (
        <p className="text-theme-subtle animate-pulse">Cargando...</p>
      ) : peso !== null ? (
        <p className="text-4xl font-bold text-white">{peso} kg</p>
      ) : (
        <p className="text-theme-subtle text-sm italic">Aún no has registrado ningún peso</p>
      )}
    </div>
  );
};

export default PesoActual;
