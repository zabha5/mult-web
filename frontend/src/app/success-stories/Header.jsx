// src/components/Header.jsx
"use client";
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <div className="h-16 w-14 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold mr-3">
            <img src="4.jpg" className="border-2 rounded border-gray-100" alt="VirsatIQ Logo" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-primary-700">VirsatIQ Ltd</h1>
        </div>
        
    
        
        {/* Mobile Menu Button */}
        
        <a
          href="./"
          className="md:block rounded-xl bg-primary-600 text-white px-5 py-2.5 text-sm md:text-base font-semibold shadow hover:shadow-lg transition hover:bg-primary-700"
        >
          Back Home
        </a>
      </div>

    </header>
  );
};

export default Header;