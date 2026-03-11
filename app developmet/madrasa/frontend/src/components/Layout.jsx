import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

const pageTitle = {
  '/': 'হোম ড্যাশবোর্ড',
  '/admission': 'নতুন ছাত্র ভর্তি',
  '/students': 'ছাত্র ম্যানেজমেন্ট',
  '/reports': 'রিপোর্ট ডাউনলোড',
  '/settings': 'সেটিংস',
  '/about': 'আমাদের সম্পর্কে',
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main area */}
      <div className="flex-1 flex flex-col lg:ml-[260px] min-h-screen">
        {/* Top header */}
        <header
          className="sticky top-0 z-10 flex items-center gap-4 px-4 py-3 shadow-md"
          style={{ background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)' }}
        >
          <button
            className="lg:hidden text-white text-2xl p-1"
            onClick={() => setSidebarOpen(true)}
          >☰</button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-lg leading-tight">
              {pageTitle[location.pathname] || 'মাদরাসা ব্যবস্থাপনা'}
            </h1>
            <p className="text-green-200 text-xs">জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center text-green-900 font-bold text-sm">
            হা
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </main>

        <footer className="text-center py-3 text-green-700 text-xs border-t border-green-200 bg-white">
          © জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা | রঘুনাথপুর, কালিয়া, নড়াইল
        </footer>
      </div>
    </div>
  );
}
