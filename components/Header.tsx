import React from 'react';
import Logo from './Logo';

const Header: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="/" aria-label="Chomoe Production Homepage">
          <Logo className="h-14" />
        </a>
        <nav>
          <button
            onClick={onNavigate}
            className="bg-brand-orange text-white font-semibold px-5 py-2 rounded-full hover:opacity-90 transition-opacity duration-300 shadow-sm"
          >
            سجل الان
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;