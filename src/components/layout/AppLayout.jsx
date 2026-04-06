import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="h-screen w-full grid grid-rows-[auto_1fr] lg:grid-cols-[auto_1fr] overflow-hidden bg-slate-50 dark:bg-gray-950">

      <div className="lg:col-span-2">
        <Header />
      </div>
      <Sidebar />
      <main className="overflow-y-auto min-w-0">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
