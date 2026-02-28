import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background-light)] font-sans text-[var(--color-navy-deep)]">
      <Sidebar />
      <main className="ml-64 p-8 min-h-screen relative overflow-x-hidden">
        {/* Decorative background element if needed, keeping it simple for now */}
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
