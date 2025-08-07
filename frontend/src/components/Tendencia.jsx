import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Tendencia = () => {
  const { user } = useAuth();
  const [diferencia, setDiferencia] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPesos = async () => {
      try {
        const res = await fetch(`http://localhost:3004/api/pesos?user_id=${user.id}`, {
          credentials: 'include',
        });
        const data = await res.json();

        if (Array.isArray(data) && data.length >= 2) {
          const ordenados = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
          const pesoActual = parseFloat(ordenados[0].weight);
          const pesoAnterior = parseFloat(ordenados[1].weight);
          const diferenciaCalculada = pesoActual - pesoAnterior;
          setDiferencia(diferenciaCalculada);
        }
      } catch (err) {
        console.error('Error obteniendo la tendencia:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPesos();
  }, [user.id]);

  const renderContenido = () => {
    if (loading) return <p className="text-gray-400 animate-pulse">Calculando...</p>;

    if (diferencia === null) {
      return <p className="text-sm text-gray-500 italic">No hay datos suficientes</p>;
    }

    const esBajada = diferencia < 0;
    const color = esBajada ? 'text-green-400' : 'text-red-400';
    const icono = esBajada ? '⬇️' : '⬆️';
    const valor = Math.abs(diferencia).toFixed(1);

    return (
      <p className={`text-lg font-semibold ${color}`}>
        {icono} {valor} kg desde ayer
      </p>
    );
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4 shadow-md h-full flex flex-col justify-center">
      <h2 className="text-sm font-semibold text-blue-300 mb-2">📊 Tendencia</h2>
      {renderContenido()}
    </div>
  );
};

export default Tendencia;
