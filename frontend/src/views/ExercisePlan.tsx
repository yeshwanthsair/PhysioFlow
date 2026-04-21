import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Play, Flame, TrendingUp } from 'lucide-react';
import MuscleVisualizer from '../ui/MuscleVisualizer';

const mockExercises = [
  { id: '1', name: 'Shoulder Pendulum', duration: '5 mins', completed: false, videoId: 'p1yE5g-N9zE', target: 'Right Shoulder' },
  { id: '2', name: 'Wall Crawl', duration: '10 mins', completed: false, videoId: 'dummy', target: 'Left Shoulder' },
  { id: '3', name: 'Neck Retraction', duration: '3 mins', completed: true, videoId: 'dummy2', target: 'Neck' }
];

export default function ExercisePlan() {
  const { userData } = useAuth();
  const [exercises, setExercises] = useState(mockExercises);
  const [streak, setStreak] = useState(5);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const toggleExercise = (id: string) => {
    setExercises(prev => prev.map(ex => {
      if (ex.id === id) {
        return { ...ex, completed: !ex.completed };
      }
      return ex;
    }));
  };

  const completedCount = exercises.filter(e => e.completed).length;
  const progressPercent = Math.round((completedCount / exercises.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Your Recovery Plan</h1>
          <p className="text-gray-500">Daily exercises prescribed by Dr. Sarah Jenkins</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center px-4 py-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl border border-orange-200 dark:border-orange-800">
            <Flame className="w-5 h-5 mr-2" />
            <span className="font-bold">{streak} Day Streak</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Exercises List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Today's Exercises</h2>
              <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{completedCount} of {exercises.length} completed</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-100 dark:bg-slate-700 rounded-full mb-6 overflow-hidden">
              <div 
                className="h-full bg-primary-500 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="space-y-4">
              {exercises.map(ex => (
                <div key={ex.id} className={`p-4 rounded-xl border transition-all ${ex.completed ? 'bg-primary-50 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800' : 'bg-gray-50 dark:bg-slate-700/50 border-gray-100 dark:border-slate-600'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button onClick={() => toggleExercise(ex.id)} className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition ${ex.completed ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-300 dark:border-slate-500 text-transparent hover:border-primary-400'}`}>
                        <CheckCircle className="w-5 h-5" />
                      </button>
                      <div>
                        <h3 className={`font-bold text-lg ${ex.completed ? 'text-primary-700 dark:text-primary-400 line-through opacity-70' : 'text-gray-900 dark:text-white'}`}>
                          {ex.name}
                        </h3>
                        <p className="text-sm text-gray-500">{ex.duration} • Targets: {ex.target}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedVideo(ex.videoId)}
                      className="p-3 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 rounded-full shadow-sm border border-gray-200 dark:border-slate-600 transition"
                      title="Watch Video Tutorial"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Mock Video Player Modal / Area */}
          {selectedVideo && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Play className="w-5 h-5 text-primary-500" /> Tutorial Video
                </h3>
                <button onClick={() => setSelectedVideo(null)} className="text-gray-500 hover:text-red-500">&times; Close</button>
              </div>
              <div className="aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center text-gray-500">
                {/* Fallback to local iframe for Youtube if videoId provided, else default player */}
                {selectedVideo === 'dummy' || selectedVideo === 'dummy2' ? (
                  <p>Video Player Placeholder for {selectedVideo}</p>
                ) : (
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${selectedVideo}`} 
                    title="Exercise Video" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen>
                  </iframe>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Muscle Visualizer */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm h-[500px] flex flex-col">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              Target Muscles
            </h2>
            <p className="text-xs text-gray-500 mb-4">Interactive 3D model highlighting the affected areas for today's workout.</p>
            <div className="flex-1 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-600">
              <MuscleVisualizer />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
