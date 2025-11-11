
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-br from-green-500 to-green-600 text-white p-10 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-2.5 drop-shadow-md">
        🌍 Ecosistemas del Planeta 🌊
      </h1>
      <p className="text-lg opacity-95">
        Descubre la diversidad de la vida en la Tierra
      </p>
    </header>
  );
};

export default Header;
