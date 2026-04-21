import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, Sun, Moon, ChevronDown, User as UserIcon, Settings as SettingsIcon, LogOut, Info, Calendar } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import clsx from 'clsx';

import Sidebar from '../ui/Sidebar';
import DashboardOverview from './DashboardOverview';
import AIChat from './AIChat';
import Appointments from './Appointments';
import MeetingRoom from './MeetingRoom';
import Reports from './Reports';
import ExercisePlan from './ExercisePlan';
import BookConsultation from './BookConsultation.tsx';
import Messages from './Messages.tsx';
import Settings from './Settings.tsx';

export default function Dashboard() {
  const { userData, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const userName = userData?.displayName || 'User';

  // Mock notifications
  const notifications = [
    { id: 1, title: 'Appointment Soon', text: 'Dr. Sarah will see you in 15 mins', time: 'Just now', icon: Calendar, color: 'text-blue-500' },
    { id: 2, title: 'New Report', text: 'Shoulder MRI analysis is ready', time: '2h ago', icon: Info, color: 'text-primary-500' },
  ];

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 overflow-hidden text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Premium Top Navbar */}
        <header className="h-20 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-8 z-30 w-full shrink-0 shadow-sm transition-all duration-300">
          <div className="flex items-center gap-6 flex-1">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white capitalize hidden md:block tracking-tight">
              {userData?.role || 'Patient'} Portal
            </h1>
            
            {/* Functional Search Bar */}
            <div className="relative max-w-md w-full ml-4 md:ml-8">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-slate-700/50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 text-sm transition-all outline-none text-gray-800 dark:text-gray-100 placeholder-gray-500"
              />
              
              {/* Search Suggestions */}
              <AnimatePresence>
                {searchOpen && searchQuery && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                    className="absolute top-14 left-0 right-0 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 p-2 z-50 overflow-hidden"
                  >
                    <p className="px-3 py-2 text-[10px] uppercase font-black text-gray-400 tracking-widest">Quick Results</p>
                    <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl transition-colors">Search for "{searchQuery}" in Reports</button>
                    <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl transition-colors">Search for "{searchQuery}" in Doctors</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6 ml-4">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 transition-all active:scale-95"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            {/* Notifications Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setNotifOpen(!notifOpen)}
                className={clsx(
                  "relative p-2.5 rounded-xl transition-all active:scale-95",
                  notifOpen ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600" : "bg-gray-50 dark:bg-slate-700/50 text-gray-500 dark:text-gray-400 hover:bg-gray-100"
                )}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
              </button>
              
              <AnimatePresence>
                {notifOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 py-3 z-50 overflow-hidden"
                  >
                    <div className="px-4 pb-3 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                      <p className="font-bold text-gray-900 dark:text-white">Notifications</p>
                      <button className="text-xs text-primary-500 font-bold hover:underline">Clear all</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className="p-4 flex gap-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer border-b border-gray-50 dark:border-slate-700/50 last:border-0">
                          <div className={clsx("w-10 h-10 rounded-xl bg-gray-50 dark:bg-slate-700 flex items-center justify-center shrink-0", n.color)}>
                            <n.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{n.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{n.text}</p>
                            <p className="text-[10px] text-gray-400 mt-1 uppercase font-black tracking-widest">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-gray-200 dark:hover:border-slate-600 active:scale-95"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-teal-400 p-[2px]">
                  <div className="w-full h-full rounded-[10px] bg-white dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                    {userData?.photoURL ? (
                      <img src={userData.photoURL} alt="User" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-primary-600 dark:text-primary-400 font-bold text-sm">
                        {userName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm font-bold leading-none mb-1">{userName}</span>
                  <span className="text-[10px] text-primary-500 leading-none capitalize font-black uppercase tracking-widest">{userData?.role || 'Patient'}</span>
                </div>
                <ChevronDown className={clsx("w-4 h-4 text-gray-400 ml-1 transition-transform", profileOpen ? "rotate-180" : "")} />
              </button>
              
              <AnimatePresence>
                {profileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-60 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 py-2 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-700">
                      <p className="text-sm text-gray-900 dark:text-white font-bold truncate">{userName}</p>
                      <p className="text-xs text-gray-500 truncate">{userData?.email}</p>
                    </div>
                    <div className="p-2">
                       <button onClick={() => { navigate('/dashboard/settings'); setProfileOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
                        <UserIcon className="w-4 h-4 text-gray-400" /> My Profile
                      </button>
                      <button onClick={() => { navigate('/dashboard/settings'); setProfileOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
                        <SettingsIcon className="w-4 h-4 text-gray-400" /> Settings
                      </button>
                    </div>
                    <div className="p-2 border-t border-gray-100 dark:border-slate-700">
                      <button onClick={() => logout()} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors font-bold">
                        <LogOut className="w-4 h-4" /> Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 dark:bg-slate-900 relative">
          <div className="container mx-auto p-4 md:p-8 max-w-7xl h-full">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper><DashboardOverview /></PageWrapper>} />
                <Route path="/book" element={<PageWrapper><BookConsultation /></PageWrapper>} />
                <Route path="/appointments" element={<PageWrapper><Appointments /></PageWrapper>} />
                <Route path="/reports" element={<PageWrapper><Reports /></PageWrapper>} />
                <Route path="/chat" element={<PageWrapper><AIChat /></PageWrapper>} />
                <Route path="/messages" element={<PageWrapper><Messages /></PageWrapper>} />
                <Route path="/exercises" element={<PageWrapper><ExercisePlan /></PageWrapper>} />
                <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
                <Route path="/meeting/:roomId" element={<PageWrapper><MeetingRoom /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.2, ease: "easeOut" }} className="h-full">
      {children}
    </motion.div>
  );
}
