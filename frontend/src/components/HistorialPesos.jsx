import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const HistorialPesos = () => {
  const { user } = useAuth();
  const [pesos, setPesos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPesos = async () => {
      try {
        const res = await fetch(`http://localhost:3004/api/pesos?user_id=${user.id}`, {
          credentials: 'include',
        });
        const data = await res.json();
        if (Array.isArray(data)) {
          // Ordena por fecha descendente
          const ordenados = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
          setPesos(ordenados);
        }
      } catch (error) {
        console.error('Error al obtener el historial de pesos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPesos();
  }, [user.id]);

  return (
    <div className="bg-theme-box text-white rounded-xl p-4 shadow-md h-full flex flex-col">
      <h2 className="text-sm font-semibold text-theme-primary mb-2">📅 Historial de Pesos</h2>

      {loading ? (
        <p className="text-theme-subtle animate-pulse">Cargando...</p>
      ) : pesos.length === 0 ? (
        <p className="text-theme-subtle italic text-sm">Aún no has registrado ningún peso</p>
      ) : (
        <div className="overflow-y-auto max-h-64 pr-2 custom-scrollbar">
          <ul className="space-y-2 text-sm">
            {pesos.map((peso) => (
              <li key={peso.id} className="flex justify-between border-b border-gray-700 pb-1">
                <span className="text-theme-subtle">
                  {new Date(peso.date).toLocaleDateString()}
                </span>
                <span className="font-semibold">{peso.weight} kg</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HistorialPesos;
