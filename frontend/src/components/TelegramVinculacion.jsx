import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const TelegramVinculacion = () => {
  const { user } = useAuth();
  const [codigo, setCodigo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCodigo = async () => {
      try {
        const res = await fetch(`http://localhost:3004/api/telegram/code?user_id=${user.id}`);
        const data = await res.json();
        if (data.success) setCodigo(data.code);
      } catch (err) {
        console.error('Error obteniendo código de Telegram:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchCodigo();
  }, [user]);

  if (loading || !user) return null;

  return (
    <div className="bg-theme-box text-white rounded-xl p-4 shadow-md my-4">
      <h2 className="text-theme-primary font-semibold mb-2">🔗 Enlaza tu cuenta con Telegram</h2>
      <p className="text-theme-subtle mb-2">
        Envía este código al bot de Telegram para vincular tu cuenta:
      </p>
      <p className="text-2xl font-bold text-theme-primary">{codigo}</p>
    </div>
  );
};

export default TelegramVinculacion;
