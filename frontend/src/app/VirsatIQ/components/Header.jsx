// src/components/Header.jsx
"use client";

const Header = ({ sidebarOpen, setSidebarOpen, activePage }) => {
  const pageTitles = {
    dashboard: "Dashboard",
    programs: "Programs Management",
    testimonials: "Testimonials Management",
    faqs: "FAQs Management",
    users: "User Management",
    settings: "System Settings",
    profile: "User Profile"
  };

  return (
    <div className="bg-white shadow-sm py-4 px-6 flex items-center justify-between md:hidden sticky top-0 z-40">
      <div className="flex items-center">
        <button 
          className="text-gray-500 mr-4"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <i className="fas fa-bars text-xl"></i>
        </button>
        <h1 className="text-xl font-bold text-primary-700">{pageTitles[activePage]}</h1>
      </div>
      <div className="flex items-center">
        <div className="relative mr-4">
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent form-input w-40" 
          />
          <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
        </div>
        <div className="relative">
          <button className="flex items-center focus:outline-none">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-600 to-primary-800 flex items-center justify-center text-white font-bold shadow-md">A</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;