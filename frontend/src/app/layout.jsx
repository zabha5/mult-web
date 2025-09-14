// src/app/layout.jsx
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'VirsatIQ Ltd - Geospatial & AI Coaching for Your Future',
  description: 'Master GIS, Remote Sensing & Machine Learning through our expert-led virtual coaching programs',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}