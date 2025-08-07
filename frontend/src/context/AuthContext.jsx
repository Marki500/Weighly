// Importamos los hooks necesarios de React
import { createContext, useContext, useEffect, useState } from 'react';

// Creamos el contexto de autenticación que se usará en toda la app
const AuthContext = createContext();

// Este es el "provider", que envolverá nuestra app y compartirá los datos del usuario
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // Estado donde guardamos la info del usuario logueado
  const [loading, setLoading] = useState(true); // Estado para saber si estamos cargando (ej. esperando respuesta del backend)

  // Al montar el componente, preguntamos al backend si el usuario ya está logueado (por ejemplo, si tiene sesión activa)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('http://localhost:3004/me', {
        credentials: 'include',
        });


        const data = await res.json();
        console.log('Respuesta del backend en /me:', data);
        if (data.user) {
          setUser(data.user); // Si hay usuario, lo guardamos en el estado
        } else {
          setUser(null); // Si no hay usuario, lo dejamos como null
        }
      } catch (error) {
        console.error('Error al obtener el usuario:', error);
        setUser(null);
      } finally {
        setLoading(false); // Terminamos de cargar, ya sea con o sin usuario
      }
    };

    fetchUser();
  }, []);

  // Valor que compartiremos con todos los componentes que consuman este contexto
  const value = { user, loading, setUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Este hook personalizado lo usamos para acceder al contexto más fácilmente
export const useAuth = () => useContext(AuthContext);
