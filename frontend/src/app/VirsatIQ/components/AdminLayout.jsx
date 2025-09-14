// src/components/AdminLayout.jsx
"use client";
import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const handleNavigation = (page) => {
    setActivePage(page);
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Mobile Header */}
      <Header 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        activePage={activePage}
      />
    
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen} 
          activePage={activePage} 
          setActivePage={handleNavigation} 
        />
        
        {/* Main Content */}
        <div className="main-content flex-1 p-6 transition-all duration-300">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;