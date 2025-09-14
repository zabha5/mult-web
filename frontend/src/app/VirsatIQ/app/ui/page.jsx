// src/app/VirsatIQ/ui/page.jsx
"use client";
import { useState, useEffect } from 'react';
import '../../styles/globals.css';
import AdminLayout from '../../components/AdminLayout';
import DashboardPage from '../../components/DashboardPage';

export default function Home() {
  return (
  <AdminLayout>
      <DashboardPage />
    </AdminLayout>

  )
}