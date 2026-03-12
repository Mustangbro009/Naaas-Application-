import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  
  const links = [
    { path: '/admin/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/properties', icon: 'real_estate_agent', label: 'Properties' },
    { path: '/admin/leads', icon: 'group', label: 'Leads' },
    { path: '/admin/media', icon: 'perm_media', label: 'Media' },
    { path: '/admin/bookings', icon: 'book_online', label: 'Bookings' },
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col md:flex-row pt-20">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-primary/10 p-6 flex flex-col gap-4 z-10">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Admin Menu</div>
        {links.map(l => (
          <Link 
            key={l.path} 
            to={l.path} 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${
              location.pathname === l.path 
                ? 'bg-primary/10 text-primary' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined">{l.icon}</span> {l.label}
          </Link>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
