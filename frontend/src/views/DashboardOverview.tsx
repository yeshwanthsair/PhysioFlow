import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Calendar, Award, Flame, TrendingUp, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

// --- Sortable Item Wrapper ---
function SortableWidget({ id, children, className }: { id: string, children: React.ReactNode, className?: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners} 
      className={`cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-50 ring-2 ring-primary-500 scale-105 shadow-2xl' : ''} ${className}`}
    >
      {children}
    </div>
  );
}


// --- Mock Data for Charts ---
const monthlyData = [
  { name: 'Jan', appointments: 4, recovery: 30 },
  { name: 'Feb', appointments: 3, recovery: 45 },
  { name: 'Mar', appointments: 6, recovery: 55 },
  { name: 'Apr', appointments: 5, recovery: 65 },
  { name: 'May', appointments: 2, recovery: 80 },
  { name: 'Jun', appointments: 7, recovery: 85 },
];


export default function DashboardOverview() {
  const { userData } = useAuth();
  const userName = userData?.displayName?.split(' ')[0] || 'User';

  const [widgetOrder, setWidgetOrder] = useState(['w-stats', 'w-chart', 'w-recovery', 'w-activity', 'w-tips']);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setWidgetOrder((items) => {
        const oldIndex = items.indexOf(active.id.toString());
        const newIndex = items.indexOf(over.id.toString());
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const renderWidget = (id: string) => {
    switch(id) {
      case 'w-stats':
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm glass-effect flex gap-4 col-span-1 min-h-[140px] items-center">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex flex-col items-center justify-center -rotate-3 shrink-0">
              <Calendar className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">Upcoming</p>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">2 <span className="text-sm font-normal text-gray-500">Sessions</span></h3>
            </div>
          </div>
        );
      case 'w-chart':
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm col-span-1 md:col-span-2 min-h-[300px]">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800 dark:text-white text-lg">Health Progress Analytics</h3>
                <span className="px-3 py-1 bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-semibold">+15% this month</span>
             </div>
             <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRecovery" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                      itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                    />
                    <Area type="monotone" dataKey="recovery" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorRecovery)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        );
      case 'w-recovery':
        return (
          <div className="bg-gradient-to-br from-primary-600 to-teal-500 p-6 rounded-3xl shadow-lg shadow-teal-500/20 text-white min-h-[140px] flex flex-col justify-between relative overflow-hidden">
             <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
                <Flame className="w-32 h-32" />
             </div>
             <div className="flex items-center gap-2 mb-2 relative z-10">
               <Flame className="w-5 h-5 text-orange-200" />
               <span className="font-medium text-teal-50 text-sm">Recovery Streak</span>
             </div>
             <div className="relative z-10">
               <h3 className="text-3xl font-bold mb-1">12 Days</h3>
               <p className="text-teal-100 text-sm">Keep it up! You're in the top 10%.</p>
             </div>
          </div>
        );
      case 'w-activity':
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm min-h-[300px]">
             <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-6">Recent Activity</h3>
             <div className="space-y-6">
                {[
                  { title: 'Completed Shoulder Rehab', time: 'Today, 9:00 AM', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
                  { title: 'New Report Generated', time: 'Yesterday', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                  { title: 'Consultation with Dr. Sarah', time: 'May 12', icon: Activity, color: 'text-primary-500', bg: 'bg-primary-50 dark:bg-primary-900/20' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.bg}`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-100 text-sm">{item.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );
      case 'w-tips':
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700/60 shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-1 h-full bg-orange-400"></div>
             <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">Daily Tip</h3>
             <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
               "Consistency is more important than intensity when recovering from joint injuries. Even 10 minutes of gentle stretching daily yields better results."
             </p>
             <button className="text-sm font-semibold text-orange-500 group-hover:text-orange-600 dark:text-orange-400 flex items-center gap-1 transition-colors">
               Read more <TrendingUp className="w-4 h-4 ml-1" />
             </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pb-10 pt-2 lg:max-w-6xl mx-auto">
      {/* Header section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
            Welcome back, {userName}! 👋
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            You have <span className="font-semibold text-primary-600 dark:text-primary-400">2 consultations</span> this week. Let's get you recovered.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-all flex items-center gap-2">
            Edit Layout
          </button>
        </div>
      </div>

      {/* Draggable Grid */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={widgetOrder} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {widgetOrder.map((id) => (
              <SortableWidget 
                key={id} 
                id={id} 
                className={id === 'w-chart' ? 'lg:col-span-2' : 'col-span-1'}
              >
                {renderWidget(id)}
              </SortableWidget>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
