'use client';

import { useState, useEffect } from 'react';
import { dbService } from '@/lib/db';
import { WorkoutData } from '@/lib/storage';
import { calculateStreak } from '@/lib/workout';
import { format, parseISO } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Progress() {
  const [workouts, setWorkouts] = useState<WorkoutData[]>([]);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await dbService.getWorkouts();
    setWorkouts(data);
    setStreak(calculateStreak(data));
    setLoading(false);
  };

  const chartData = workouts
    .filter(w => w.results)
    .slice(-10)
    .map(w => ({
      date: format(parseISO(w.date), 'MM/dd'),
      pushups: w.results?.pushups || 0,
      squats: w.results?.squats || 0,
    }));

  return (
    <main className="max-w-md mx-auto px-4 py-6 space-y-4">
      <h1 className="text-4xl font-bold mb-6">Progress</h1>

      <div className="card p-8">
        <div className="text-center">
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-3">Current Streak</p>
          <div className="relative inline-block">
            <div className="text-7xl font-bold bg-gradient-to-br from-orange-500 to-orange-600 bg-clip-text text-transparent">
              {streak}
            </div>
            <div className="absolute -inset-4 bg-orange-500/10 rounded-full blur-xl -z-10"></div>
          </div>
          <p className="text-zinc-400 mt-2 text-lg">days in a row</p>
        </div>
      </div>

      {chartData.length > 0 && (
        <>
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">💪</span>
              Push-ups Progress
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="date" stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                <YAxis stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="pushups" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">🦵</span>
              Squats Progress
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="date" stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                <YAxis stroke="#a1a1aa" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="squats" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">Recent Workouts</h2>
        <div className="space-y-2">
          {workouts.slice(0, 7).map((workout) => (
            <div
              key={workout.date}
              className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition"
            >
              <div>
                <p className="font-semibold">{format(parseISO(workout.date), 'MMM dd, yyyy')}</p>
                <p className="text-sm text-zinc-400 capitalize">{workout.type}</p>
              </div>
              {workout.results ? (
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : (
                <div className="w-8 h-8 border-2 border-zinc-600 rounded-full"></div>
              )}
            </div>
          ))}
          {workouts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">🏋️</div>
              <p className="text-zinc-400">No workouts yet</p>
              <p className="text-sm text-zinc-500 mt-1">Start your journey today!</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
