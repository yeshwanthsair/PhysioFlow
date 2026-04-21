import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useAuth } from '../contexts/AuthContext';
import { Star, Clock, Video, User } from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
}

interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetingRoomId: string;
}

export default function Appointments() {
  const { userData } = useAuth();
  const [date, setDate] = useState<Date>(new Date());
  const [doctors, setDoctors] = useState<Doctor[]>([
    { id: 'doc1', name: 'Dr. Sarah Jenkins', specialty: 'Sports Injury', experience: 10, rating: 4.8 },
    { id: 'doc2', name: 'Dr. Mark Allen', specialty: 'Post-Surgery Rehab', experience: 15, rating: 4.9 },
    { id: 'doc3', name: 'Dr. Emily Chen', specialty: 'Geriatric Physical Therapy', experience: 8, rating: 4.7 }
  ]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  
  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

  useEffect(() => {
    // In a real app we would load docs and appointments from Firestore here
    // For MVP we mock the doctors and only load user's appointments
    if (userData) {
      loadAppointments();
    }
  }, [userData]);

  const loadAppointments = async () => {
    if (!userData) return;
    try {
      const q = query(
        collection(db, 'appointments'),
        where(userData.role === 'doctor' ? 'doctorId' : 'patientId', '==', userData.uid)
      );
      const snap = await getDocs(q);
      const appts = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
      setAppointments(appts);
    } catch (e) {
      console.error('Failed to load appointments', e);
    }
  };

  const handleBooking = async () => {
    if (!selectedDoctor || !selectedSlot || !userData) return;

    try {
      const newAppt = {
        doctorId: selectedDoctor.id,
        patientId: userData.uid,
        doctorName: selectedDoctor.name,
        date: date.toISOString().split('T')[0],
        timeSlot: selectedSlot,
        status: 'upcoming',
        meetingRoomId: `room-${Date.now()}`
      };

      await addDoc(collection(db, 'appointments'), newAppt);
      alert('Appointment Booked Successfully!');
      setSelectedDoctor(null);
      setSelectedSlot(null);
      loadAppointments();
    } catch (e) {
      console.error('Booking failed', e);
      alert('Failed to book appointment');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Appointments</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Booking flow (for patients only conceptually, but doctors can see their agenda) */}
        {userData?.role === 'patient' && (
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Book a Consultation</h2>
              
              {!selectedDoctor ? (
                <div>
                  <h3 className="text-sm font-medium mb-3 text-gray-500">Select a Specialist</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {doctors.map(doc => (
                      <div 
                        key={doc.id}
                        onClick={() => setSelectedDoctor(doc)}
                        className="p-4 rounded-xl border border-gray-200 dark:border-slate-600 hover:border-primary-500 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-primary-600" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white">{doc.name}</p>
                            <p className="text-xs text-primary-600 dark:text-primary-400">{doc.specialty}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500 mt-3">
                          <span className="flex items-center"><Star className="w-3 h-3 text-yellow-400 mr-1"/> {doc.rating}</span>
                          <span>{doc.experience} Yrs Exp</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <button 
                    onClick={() => setSelectedDoctor(null)}
                    className="text-sm text-primary-600 font-medium hover:underline"
                  >
                    &larr; Back to specialists
                  </button>
                  <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center">
                      <User className="text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{selectedDoctor.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{selectedDoctor.specialty}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Select Date</label>
                      <div className="bg-white dark:bg-slate-800 rounded-xl custom-calendar-wrapper">
                        <Calendar onChange={(val) => setDate(val as Date)} value={date} className="w-full rounded-xl border-gray-200 shadow-sm" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Select Time</label>
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map(slot => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${selectedSlot === slot ? 'bg-primary-600 border-primary-600 text-white' : 'border-gray-200 text-gray-700 hover:border-primary-400 dark:border-slate-600 dark:text-gray-300'}`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleBooking}
                    disabled={!selectedSlot}
                    className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl disabled:opacity-50 hover:bg-primary-700 transition"
                  >
                    Confirm Booking
                  </button>

                </div>
              )}
            </div>
          </div>
        )}

        {/* Right Side: My Appointments */}
        <div className={`space-y-6 ${userData?.role === 'doctor' ? 'col-span-3' : 'lg:col-span-1'}`}>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm h-full">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">My Appointments</h2>
            {appointments.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-6 text-gray-500 text-center">
                <Clock className="w-10 h-10 mb-2 opacity-50" />
                <p>No upcoming appointments found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map(appt => (
                  <div key={appt.id} className="p-4 rounded-xl border border-gray-100 dark:border-slate-600 bg-gray-50 dark:bg-slate-700/50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{userData?.role === 'patient' ? appt.doctorName : `Patient: ${appt.patientId.substring(0,6)}`}</p>
                        <p className="text-sm text-gray-500">{appt.date} • {appt.timeSlot}</p>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md uppercase">
                        {appt.status}
                      </span>
                    </div>
                    {/* Launch Video Call button */}
                    <a 
                      href={`/dashboard/meeting/${appt.meetingRoomId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 w-full py-2 bg-secondary-500 hover:bg-secondary-600 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition"
                    >
                      <Video className="w-4 h-4" />
                      Join Call
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
