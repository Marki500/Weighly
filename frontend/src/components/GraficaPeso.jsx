import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { format } from 'date-fns';

const GraficaPeso = () => {
  const { user } = useAuth();
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPesos = async () => {
      try {
        const res = await fetch(`http://localhost:3004/api/pesos?user_id=${user.id}`, {
          credentials: 'include',
        });
        const data = await res.json();

        if (Array.isArray(data)) {
          const ordenados = [...data]
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((p) => ({
              fecha: format(new Date(p.date), 'dd/MM'),
              peso: parseFloat(p.weight),
            }));
          setDatos(ordenados);
        }
      } catch (err) {
        console.error('Error obteniendo datos de la gráfica:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPesos();
  }, [user.id]);

  return (
    <div className="bg-gray-800 rounded-xl p-4 shadow-md h-full">
      <h2 className="text-sm font-semibold text-blue-300 mb-4">📈 Evolución del peso</h2>
      {loading ? (
        <p className="text-gray-400 animate-pulse">Cargando gráfica...</p>
      ) : datos.length < 2 ? (
        <p className="text-sm text-gray-500 italic">No hay suficientes datos para mostrar la gráfica.</p>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={datos}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="fecha" stroke="#ccc" />
            <YAxis stroke="#ccc" domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', borderColor: '#4b5563', color: '#fff' }}
              labelStyle={{ color: '#fff' }}
            />
            <Line
              type="monotone"
              dataKey="peso"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default GraficaPeso;
