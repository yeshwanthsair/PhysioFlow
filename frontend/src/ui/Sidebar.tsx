import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CalendarPlus, FileText, MessageSquare, Activity, Settings, MessageCircle } from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const { userData } = useAuth();
  
  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: Home, exact: true },
    { name: 'Book Consultation', path: '/dashboard/book', icon: CalendarPlus },
    { name: 'AI Assistant', path: '/dashboard/chat', icon: MessageSquare },
    { name: 'Reports', path: '/dashboard/reports', icon: FileText },
    { name: 'Messages', path: '/dashboard/messages', icon: MessageCircle },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 h-full flex flex-col transition-all z-30">
      <div className="h-20 flex items-center px-8 border-b border-gray-200 dark:border-slate-700 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-teal-400 flex items-center justify-center mr-3 shadow-sm">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-teal-500">
          PhysioFlow
        </span>
      </div>

      <div className="flex-1 py-6 overflow-y-auto custom-scrollbar">
        <div className="px-6 mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Menu</p>
        </div>
        <nav className="space-y-1.5 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 shadow-sm ring-1 ring-primary-100 dark:ring-primary-900/50'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 hover:text-gray-900 dark:hover:bg-slate-700/50 dark:hover:text-gray-200'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={clsx(
                      "w-5 h-5 mr-3 flex-shrink-0 transition-colors duration-200",
                      isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                    )} />
                    {item.name}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-600 dark:bg-primary-500 rounded-r-full shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-slate-700">
        <div className="bg-gradient-to-br from-primary-500 to-teal-400 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity className="w-16 h-16 transform rotate-12" />
          </div>
          <p className="text-sm font-bold mb-1">Go Premium</p>
          <p className="text-xs text-white/80 mb-3 relative z-10 w-4/5">Get unlimited AI consultations.</p>
          <button className="w-full text-xs font-semibold bg-white text-primary-600 py-2 rounded-lg hover:bg-gray-50 transition-colors shadow-sm relative z-10">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}
