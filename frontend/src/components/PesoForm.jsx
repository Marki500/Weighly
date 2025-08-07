// src/components/PesoForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const PesoForm = () => {
  const { user } = useAuth();
  const [peso, setPeso] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:3004/api/pesos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          user_id: user.id,
          peso: parseFloat(peso),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setMensaje('Peso registrado correctamente ✅');
        setError(false);
        setPeso('');
      } else {
        setMensaje('Error al guardar el peso ❌');
        setError(true);
      }
    } catch (error) {
      console.error('Error al enviar peso:', error);
      setMensaje('Error de red ❌');
      setError(true);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-white">Registrar peso</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          step="0.1"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          placeholder="Introduce tu peso en kg"
          required
          className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-200 text-white font-semibold py-2 px-4 rounded-md shadow-md"
        >
          Guardar peso
        </button>
      </form>
      {mensaje && (
        <p
          className={`mt-4 text-sm font-medium ${
            error ? 'text-red-400' : 'text-green-400'
          }`}
        >
          {mensaje}
        </p>
      )}
    </div>
  );
};

export default PesoForm;
