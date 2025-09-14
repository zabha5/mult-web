// src/components/Sidebar.jsx
"use client";

const Sidebar = ({ isOpen, activePage, setActivePage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'tachometer-alt' },
    { id: 'programs', label: 'Programs', icon: 'graduation-cap' },
    { id: 'testimonials', label: 'Testimonials', icon: 'comment-alt' },
    { id: 'faqs', label: 'FAQs', icon: 'question-circle' },
    { id: 'users', label: 'Users', icon: 'users' },
    { id: 'settings', label: 'Settings', icon: 'cog' },
  ];

  const accountItems = [
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'logout', label: 'Logout', icon: 'sign-out-alt' },
  ];

  const handleItemClick = (itemId) => {
    if (itemId === 'logout') {
      if (confirm('Are you sure you want to logout?')) {
        alert('Logging out...');
      }
    } else {
      setActivePage(itemId);
    }
  };

  return (
    <div className={`sidebar bg-gradient-to-r from-primary-800 to-primary-600 text-white shodow-xl text-white fixed md:relative h-screen overflow-y-auto transition-all duration-300 z-50 ${isOpen ? 'active' : ''}`}>
      <div className="p-6 border-b border-primary-700">
        <h1 className="text-xl font-bold text-white flex items-center">
          <i className="fas fa-globe-americas mr-3 text-primary-300"></i> 
          <span className="bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">
            VirsatIQ Admin
          </span>
        </h1>
        <p className="text-sm text-primary-300 mt-1">Content Management System</p>
      </div>
      
      <div className="p-4">
        <p className="text-xs uppercase text-primary-400 font-semibold mb-3">Main Navigation</p>
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="mb-1">
              <button
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left flex items-center p-3 text-base font-medium rounded-lg transition-all duration-200 ${
                  activePage === item.id 
                    ? 'bg-white/10 text-white shadow-lg' 
                    : 'text-primary-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                <i className={`fas fa-${item.icon} mr-3 ${activePage === item.id ? 'text-primary-300' : 'text-primary-400'}`}></i> 
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        
        <p className="text-xs uppercase text-primary-400 font-semibold my-3">Account</p>
        <ul>
          {accountItems.map((item) => (
            <li key={item.id} className="mb-1">
              <button
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left flex items-center p-3 text-base font-medium rounded-lg transition-all duration-200 ${
                  activePage === item.id 
                    ? 'bg-white/10 text-white shadow-lg' 
                    : 'text-primary-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                <i className={`fas fa-${item.icon} mr-3 ${activePage === item.id ? 'text-primary-300' : 'text-primary-400'}`}></i> 
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;