import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Search, Star, Video, MapPin, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock doctors data
const MOCK_DOCTORS = [
  { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Orthopedic Specialist', rating: 4.9, reviews: 124, image: 'https://i.pravatar.cc/150?img=47' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Sports Physiotherapist', rating: 4.8, reviews: 98, image: 'https://i.pravatar.cc/150?img=11' },
  { id: 3, name: 'Dr. Emily Carter', specialty: 'Neuromuscular Rehab', rating: 5.0, reviews: 210, image: 'https://i.pravatar.cc/150?img=5' },
];

const TIME_SLOTS = ['09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:00 PM'];

export default function BookConsultation() {
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [consultType, setConsultType] = useState<'online' | 'offline'>('online');
  const [date, setDate] = useState<Date>(new Date());
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleBooking = () => {
    // In a real app, logic to save to Firebase goes here
    setShowModal(true);
    setTimeout(() => {
      setShowModal(false);
      // Reset or redirect
    }, 3000);
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Book a Consultation</h2>
        <p className="text-gray-500 dark:text-gray-400">Find the right specialist and schedule your session instantly.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Doctor Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Select Specialist</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search doctors..." 
                  className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 text-sm outline-none text-gray-800 dark:text-gray-100 placeholder-gray-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              {MOCK_DOCTORS.map((doc) => (
                <div 
                  key={doc.id}
                  onClick={() => setSelectedDoctor(doc.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedDoctor === doc.id 
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500 shadow-sm' 
                      : 'border-gray-100 dark:border-slate-700/60 hover:border-gray-300 dark:hover:border-slate-500'
                  }`}
                >
                  <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-full object-cover shadow-sm" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 dark:text-white">{doc.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{doc.specialty}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500">{doc.rating}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{doc.reviews} reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Time & Date Selection */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Schedule Time</h3>

            {/* Type Selection */}
            <div className="flex p-1 bg-gray-50 dark:bg-slate-700/50 rounded-xl mb-6">
              <button 
                onClick={() => setConsultType('online')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${
                  consultType === 'online' ? 'bg-white dark:bg-slate-600 shadow-sm text-primary-600 dark:text-primary-400' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Video className="w-4 h-4" /> Video Call
              </button>
              <button 
                onClick={() => setConsultType('offline')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${
                  consultType === 'offline' ? 'bg-white dark:bg-slate-600 shadow-sm text-primary-600 dark:text-primary-400' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <MapPin className="w-4 h-4" /> In-Clinic
              </button>
            </div>

            {/* Calendar */}
            <div className="custom-calendar-wrapper mb-6">
              <style>{`
                .react-calendar { border: none !important; width: 100% !important; background: transparent !important; font-family: inherit; }
                .react-calendar__navigation button { min-width: 44px; background: none; font-weight: 600; color: inherit; border-radius: 8px; }
                .react-calendar__navigation button:hover { background: rgba(20, 184, 166, 0.1) !important; color: #14b8a6; }
                .react-calendar__month-view__days__day { padding: 0.5em !important; border-radius: 8px; color: inherit; }
                .react-calendar__tile--active { background: #14b8a6 !important; color: white !important; font-weight: bold; border-radius: 8px; }
                .react-calendar__tile:hover:not(.react-calendar__tile--active) { background: rgba(20, 184, 166, 0.1) !important; color: #14b8a6; }
                .dark .react-calendar__month-view__days__day { color: #f8fafc; }
                .dark .react-calendar__navigation button:disabled { color: #475569; }
                .dark .react-calendar__month-view__days__day--neighboringMonth { color: #475569; }
              `}</style>
              <Calendar 
                onChange={(val) => setDate(val as Date)} 
                value={date} 
                minDate={new Date()}
                prev2Label={null}
                next2Label={null}
              />
            </div>

            {/* Time Slots */}
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Available Slots</h4>
            <div className="grid grid-cols-3 gap-2 mb-6">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTimeSlot(slot)}
                  className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                    timeSlot === slot 
                      ? 'bg-primary-500 border-primary-500 text-white shadow-md' 
                      : 'border-gray-200 dark:border-slate-600 text-gray-600 dark:text-gray-300 hover:border-primary-400 hover:text-primary-500'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>

            {/* Submit Button */}
            <button 
              onClick={handleBooking}
              disabled={!selectedDoctor || !timeSlot}
              className="w-full py-3.5 bg-gradient-to-r from-primary-600 to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </motion.div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Booking Confirmed!</h2>
              <p className="text-gray-500 dark:text-gray-300 text-sm mb-6">
                Your consultation has been scheduled successfully. You will receive an email confirmation shortly.
              </p>
              <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4 text-left mb-6">
                 <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-4 h-4 text-primary-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{date.toDateString()} at {timeSlot}</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Video className="w-4 h-4 text-primary-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 capitalize">{consultType} Consultation</span>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
