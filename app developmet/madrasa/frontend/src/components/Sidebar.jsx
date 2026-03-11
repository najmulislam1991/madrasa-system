import React from 'react';
import { NavLink } from 'react-router-dom';
import MasjidLogo from './MasjidLogo';

const navItems = [
  { path: '/', label: 'হোম', icon: '🏠' },
  { path: '/admission', label: 'ছাত্র ভর্তি', icon: '📝' },
  { path: '/students', label: 'ছাত্র ম্যানেজমেন্ট', icon: '👥' },
  { path: '/reports', label: 'রিপোর্ট ডাউনলোড', icon: '📥' },
  { path: '/settings', label: 'সেটিংস', icon: '⚙️' },
  { path: '/about', label: 'আমাদের সম্পর্কে', icon: 'ℹ️' },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full z-30 transition-transform duration-300 flex flex-col
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{
          width: '260px',
          background: 'linear-gradient(180deg, #003300 0%, #1B5E20 100%)',
          boxShadow: '4px 0 20px rgba(0,0,0,0.3)',
        }}
      >
        {/* Header */}
        <div className="p-5 border-b border-green-700 flex items-center gap-3">
          <MasjidLogo size={48} color="#C9A84C" />
          <div>
            <p className="text-yellow-300 font-bold text-sm leading-tight">জামিয়া হাসানিয়া</p>
            <p className="text-green-300 text-xs">কওমিয়া ও এতিমখানা</p>
          </div>
          <button
            className="ml-auto text-green-300 hover:text-white lg:hidden"
            onClick={() => setOpen(false)}
          >✕</button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3.5 mx-3 my-0.5 rounded-lg transition-all duration-200 text-sm
                ${isActive
                  ? 'bg-yellow-400 text-green-900 font-bold shadow-lg'
                  : 'text-green-100 hover:bg-green-800 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-green-700 text-center">
          <p className="text-green-400 text-xs">রঘুনাথপুর, কালিয়া, নড়াইল</p>
          <p className="text-green-400 text-xs mt-1">০১৭৫২৩৬৮৭৪১</p>
        </div>
      </aside>
    </>
  );
}
