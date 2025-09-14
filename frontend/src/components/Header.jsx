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
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-primary-600 transition">Home</a>
          <a href="#about" className="hover:text-primary-600 transition">About</a>
          <a href="#programs" className="hover:text-primary-600 transition">Programs</a>
          <a href="#faq" className="hover:text-primary-600 transition">FAQ</a>
          <a href="#testimonials" className="hover:text-primary-600 transition">Testimonials</a>
          <a href="#contact" className="hover:text-primary-600 transition">Contact</a>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-500"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdU5urPEZKGWbYEkRZ7AFNIQXuRffhTTjWlh6_8XFLIJxd8ug/viewform"
          className="hidden md:block rounded-xl bg-primary-600 text-white px-5 py-2.5 text-sm md:text-base font-semibold shadow hover:shadow-lg transition hover:bg-primary-700"
        >
          Book Your Spot
        </a>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col p-4 space-y-4">
            <a href="#" className="hover:text-primary-600 transition">Home</a>
            <a href="#about" className="hover:text-primary-600 transition">About</a>
            <a href="#programs" className="hover:text-primary-600 transition">Programs</a>
            <a href="#faq" className="hover:text-primary-600 transition">FAQ</a>
            <a href="#testimonials" className="hover:text-primary-600 transition">Testimonials</a>
            <a href="#contact" className="hover:text-primary-600 transition">Contact</a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdU5urPEZKGWbYEkRZ7AFNIQXuRffhTTjWlh6_8XFLIJxd8ug/viewform"
              className="rounded-xl bg-primary-600 text-white px-5 py-2.5 text-center font-semibold shadow hover:shadow-lg transition hover:bg-primary-700"
            >
              Book Your Spot
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;