import React from 'react';
import logo from '../assets/logo-horizontal-weighly.webp'; // ruta al logo

const Header = ({ user }) => {
  return (
    <header className="bg-theme-box shadow-md px-6 py-4 flex items-center justify-between rounded-xl mb-10">
      {/* Logo + Nombre */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="Weighly Logo"
          className="h-20 w-auto"
        />
      </div>

      {/* Usuario + Logout */}
      <div className="flex items-center gap-4">
        <div className="text-sm text-white text-right leading-tight">
          <p className="font-semibold">{user.name}</p>
          <p className="text-xs text-theme-subtle">{user.email}</p>
        </div>
        <a href="http://localhost:3004/logout">
          <button className="bg-theme-danger hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
            Cerrar sesión
          </button>
        </a>
      </div>
    </header>
  );
};

export default Header;
