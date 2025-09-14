"use client";
import { useState } from "react";
import Head from "next/head";
import {
  LayoutDashboard,
  GraduationCap,
  MessageSquare,
  HelpCircle,
  Users,
  Settings,
  User,
  LogOut,
  Menu,
  Globe,
} from "lucide-react";

export default function AdminPanel() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "programs", label: "Programs", icon: <GraduationCap size={18} /> },
    { id: "testimonials", label: "Testimonials", icon: <MessageSquare size={18} /> },
    { id: "faqs", label: "FAQs", icon: <HelpCircle size={18} /> },
    { id: "users", label: "Users", icon: <Users size={18} /> },
    { id: "settings", label: "Settings", icon: <Settings size={18} /> },
  ];

  const accountItems = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "logout", label: "Logout", icon: <LogOut size={18} /> },
  ];

  const handleNavClick = (id) => {
    if (id === "logout") {
      if (confirm("Are you sure you want to logout?")) {
        alert("Logging out...");
      }
    } else {
      setActivePage(id);
      if (window.innerWidth < 768) setSidebarOpen(false);
    }
  };

  return (
    <>
      <Head>
        <title>VirsatIQ Ltd - Admin Panel</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="flex bg-gray-50 font-sans overflow-hidden">
        {/* Mobile Header */}
        <div className="bg-white shadow-sm py-4 px-6 flex items-center justify-between md:hidden">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-500 mr-4"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-xl font-bold text-primary-700">VirsatIQ Admin</h1>
          </div>
          <div className="flex items-center">
            <button className="flex items-center focus:outline-none">
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                A
              </div>
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div
          className={`sidebar bg-white shadow-md fixed md:relative h-screen overflow-y-auto w-[260px] transition-all duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-xl font-bold text-primary-700 flex items-center">
              <Globe className="mr-2" size={20} /> VirsatIQ Admin
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Content Management System
            </p>
          </div>

          <div className="p-4">
            <p className="text-xs uppercase text-gray-500 font-semibold mb-3">
              Main Navigation
            </p>
            <ul>
              {navItems.map((item) => (
                <li key={item.id} className="mb-1">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 w-full text-left p-3 text-base font-medium rounded-lg ${
                      activePage === item.id
                        ? "bg-sky-50 text-sky-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.icon} {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <p className="text-xs uppercase text-gray-500 font-semibold my-3">
              Account
            </p>
            <ul>
              {accountItems.map((item) => (
                <li key={item.id} className="mb-1">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 w-full text-left p-3 text-base font-medium rounded-lg ${
                      activePage === item.id
                        ? "bg-sky-50 text-sky-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.icon} {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content flex-1 p-6 overflow-y-auto">
          {activePage === "dashboard" && (
            <div id="dashboard" className="page active">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Dashboard
              </h2>
              <p className="text-gray-600 mb-6">
                Welcome back, Admin! Here's what's happening today.
              </p>
            </div>
          )}

          {activePage === "programs" && (
            <div id="programs" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Programs Management
              </h2>
              <p className="text-gray-600 mb-6">
                Manage all training programs offered by VirsatIQ
              </p>
            </div>
          )}

          {activePage === "testimonials" && (
            <div id="testimonials" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Testimonials Management
              </h2>
              <p className="text-gray-600">Manage student testimonials</p>
            </div>
          )}

          {activePage === "faqs" && (
            <div id="faqs" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                FAQs Management
              </h2>
              <p className="text-gray-600">Manage frequently asked questions</p>
            </div>
          )}

          {activePage === "users" && (
            <div id="users" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                User Management
              </h2>
              <p className="text-gray-600">Manage system users</p>
            </div>
          )}

          {activePage === "settings" && (
            <div id="settings" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                System Settings
              </h2>
              <p className="text-gray-600">Configure system preferences</p>
            </div>
          )}

          {activePage === "profile" && (
            <div id="profile" className="page">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                User Profile
              </h2>
              <p className="text-gray-600">Manage your account settings</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
