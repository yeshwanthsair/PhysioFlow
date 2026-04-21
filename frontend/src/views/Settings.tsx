import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { 
  User, 
  Lock, 
  Bell, 
  Moon, 
  Sun, 
  Palette, 
  Shield, 
  LogOut, 
  ChevronRight,
  Camera,
  Check,
  Activity,
  Heart,
  Droplets,
  AlertCircle,
  PhoneCall,
  MapPin,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export default function Settings() {
  const { userData, logout, updateUserData } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'privacy'>('profile');
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [displayName, setDisplayName] = useState('');
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [newAllergy, setNewAllergy] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  // Hydrate form from userData
  useEffect(() => {
    if (userData) {
      setDisplayName(userData.displayName || '');
      setGender(userData.gender || 'Male');
      setAddress(userData.address || '');
      setBloodGroup(userData.bloodGroup || '');
      setHeight(userData.height?.toString() || '');
      setWeight(userData.weight?.toString() || '');
      setAllergies(userData.allergies || []);
      setEmergencyName(userData.emergencyContact?.name || '');
      setEmergencyRelation(userData.emergencyContact?.relation || '');
      setEmergencyPhone(userData.emergencyContact?.phone || '');
    }
  }, [userData]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUserData({
        displayName,
        gender,
        address,
        bloodGroup,
        height: height ? parseFloat(height) : undefined,
        weight: weight ? parseFloat(weight) : undefined,
        allergies,
        emergencyContact: {
          name: emergencyName,
          relation: emergencyRelation,
          phone: emergencyPhone
        }
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      console.error("Failed to save profile", err);
    } finally {
      setLoading(false);
    }
  };

  const addAllergy = () => {
    if (newAllergy && !allergies.includes(newAllergy)) {
      setAllergies([...allergies, newAllergy]);
      setNewAllergy('');
    }
  };

  const removeAllergy = (tag: string) => {
    setAllergies(allergies.filter(a => a !== tag));
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Account Settings</h2>
        <p className="text-gray-500 dark:text-gray-400">Manage your clinical profile, preferences, and security.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          {[
            { id: 'profile', label: 'Clinical Profile', icon: User },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'privacy', label: 'Privacy & Security', icon: Shield },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={clsx(
                "w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-white dark:bg-slate-800 shadow-md text-primary-600 dark:text-primary-400 ring-1 ring-gray-100 dark:ring-slate-700" 
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800/50"
              )}
            >
              <div className="flex items-center gap-3">
                <tab.icon className="w-5 h-5" />
                <span className="text-sm font-bold tracking-tight">{tab.label}</span>
              </div>
              <ChevronRight className={clsx("w-4 h-4 transition-transform", activeTab === tab.id ? "rotate-90" : "")} />
            </button>
          ))}
          
          <div className="pt-6">
            <button 
              onClick={() => logout()}
              className="w-full flex items-center gap-3 p-4 rounded-2xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 group"
            >
              <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="text-sm font-bold tracking-tight">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-8">
          {activeTab === 'profile' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Header Profile Section */}
              <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700/60 shadow-sm p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-8">
                  <div className="relative group">
                    <div className="w-28 h-28 rounded-[2rem] bg-gradient-to-tr from-primary-500 to-teal-400 p-1">
                      <div className="w-full h-full rounded-[1.8rem] bg-white dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                        {userData?.photoURL ? (
                          <img src={userData.photoURL} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                        )}
                      </div>
                    </div>
                    <button className="absolute -bottom-2 -right-2 p-2.5 bg-white dark:bg-slate-700 rounded-xl shadow-lg border border-gray-100 dark:border-slate-600 text-primary-500 hover:scale-110 transition-transform">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-wider mb-1">
                      {displayName || 'New User'}
                    </h3>
                    <p className="text-sm text-gray-500 font-bold tracking-tight mb-4">{userData?.email}</p>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-widest rounded-full">Patient Account</span>
                      <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] font-black uppercase tracking-widest rounded-full">Verified</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Details Section */}
              <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700/60 shadow-sm p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-gray-800 dark:text-white uppercase tracking-wider">Demographics</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Preferred Name</label>
                    <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Gender</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20 text-gray-800 dark:text-gray-100 appearance-none">
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Primary Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Wellness Way, Health City" className="w-full pl-11 pr-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Metrics Section */}
              <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700/60 shadow-sm p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-500">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-gray-800 dark:text-white uppercase tracking-wider">Clinical Vitals & Data</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5"><Droplets className="w-3 h-3 text-red-500" /> Blood Group</label>
                    <input type="text" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} placeholder="O+" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold text-center uppercase" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5"><Activity className="w-3 h-3 text-blue-500" /> Height (cm)</label>
                    <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold text-center" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5"><Heart className="w-3 h-3 text-pink-500" /> Weight (kg)</label>
                    <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold text-center" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5">BMI Status</label>
                    <div className="w-full px-5 py-3.5 bg-gray-100 dark:bg-slate-700 border-none rounded-2xl text-sm font-bold text-center text-gray-500">
                      {height && weight ? (parseFloat(weight) / ((parseFloat(height)/100)**2)).toFixed(1) : '—'}
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5"><AlertCircle className="w-3 h-3 text-orange-500" /> Allergies / Health Conditions</label>
                  <div className="flex flex-wrap gap-2 p-2 bg-gray-50 dark:bg-slate-700/50 rounded-2xl">
                    {allergies.map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-white dark:bg-slate-600 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 shadow-sm flex items-center gap-2">
                        {tag} <button onClick={() => removeAllergy(tag)} className="text-gray-400 hover:text-red-500">✕</button>
                      </span>
                    ))}
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-600 rounded-xl px-2 py-1 shadow-sm">
                      <input 
                        type="text" 
                        value={newAllergy} 
                        onChange={(e) => setNewAllergy(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addAllergy()}
                        placeholder="New allergy..." 
                        className="bg-transparent border-none outline-none text-xs font-bold w-24" 
                      />
                      <button onClick={addAllergy} className="text-primary-500 text-xs font-bold">+</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact Section */}
              <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700/60 shadow-sm p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/30 flex items-center justify-center text-red-500">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-gray-800 dark:text-white uppercase tracking-wider">Emergency Contact</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Contact Name</label>
                    <input type="text" value={emergencyName} onChange={(e) => setEmergencyName(e.target.value)} placeholder="Full Name" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Relationship</label>
                    <input type="text" value={emergencyRelation} onChange={(e) => setEmergencyRelation(e.target.value)} placeholder="e.g. Spouse" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-1">Phone Number</label>
                    <input type="text" value={emergencyPhone} onChange={(e) => setEmergencyPhone(e.target.value)} placeholder="+1 (000) 000-0000" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-700/50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 pb-10">
                <button 
                  onClick={handleSave}
                  disabled={loading}
                  className={clsx(
                    "flex items-center gap-2 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-300",
                    isSaved ? "bg-green-500 text-white shadow-lg shadow-green-500/20" : "bg-primary-600 text-white hover:shadow-xl shadow-primary-600/20 hover:-translate-y-0.5 disabled:opacity-50"
                  )}
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isSaved ? <><Check className="w-4 h-4" /> Profile Updated</> : (loading ? 'Saving Changes...' : 'Update Clinical Records')}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
             <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-700 shadow-sm">
                <h3 className="text-lg font-black text-gray-800 dark:text-white uppercase tracking-wider mb-8">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Email Alerts', text: 'Receive reports and appointment info via email', active: true },
                    { title: 'Browser Support', text: 'Enable push notifications for real-time updates', active: false },
                    { title: 'SMS Reminders', text: 'Get text messages 1 hour before appointments', active: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/30 rounded-2xl">
                      <div>
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.text}</p>
                      </div>
                      <div className={clsx("w-12 h-6 rounded-full flex items-center px-1 cursor-pointer transition-colors", item.active ? "bg-primary-500" : "bg-gray-300 dark:bg-slate-600")}>
                        <div className={clsx("w-4 h-4 bg-white rounded-full shadow-sm transition-transform", item.active ? "translate-x-6" : "")} />
                      </div>
                    </div>
                  ))}
                </div>
             </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
