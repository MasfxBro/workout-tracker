'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { dbService } from '@/lib/db';
import { UserProfile } from '@/lib/storage';

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [startDate, setStartDate] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await dbService.getProfile();
    if (data) {
      setProfile(data);
      setStartDate(data.startDate);
    } else {
      setIsEditing(true);
      setStartDate(format(new Date(), 'yyyy-MM-dd'));
    }
  };

  const handleSave = async () => {
    const newProfile: UserProfile = {
      startDate,
      currentPhase: 1,
    };
    await dbService.saveProfile(newProfile);
    setProfile(newProfile);
    setIsEditing(false);
  };

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  }, []);

  return (
    <main className="max-w-md mx-auto px-4 py-6 space-y-4">
      <h1 className="text-4xl font-bold mb-6">Profile</h1>

      <div className="card p-6">
        <h2 className="text-xl font-bold mb-6">Program Details</h2>
        
        {!isEditing && profile ? (
          <div className="space-y-6">
            <div className="p-4 bg-zinc-800 rounded-xl">
              <p className="text-xs text-zinc-500 uppercase tracking-wide mb-2">Start Date</p>
              <p className="text-xl font-semibold">{format(new Date(profile.startDate), 'MMM dd, yyyy')}</p>
            </div>
            <div className="p-4 bg-zinc-800 rounded-xl">
              <p className="text-xs text-zinc-500 uppercase tracking-wide mb-2">Program Duration</p>
              <p className="text-xl font-semibold">12 months (4 phases)</p>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="btn-secondary"
            >
              Edit Details
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Program Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
            <button
              onClick={handleSave}
              className="btn-primary"
            >
              Save
            </button>
          </div>
        )}
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">Weekly Schedule</h2>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl">
            <span className="font-medium">Monday</span>
            <span className="text-blue-400 font-semibold">Full Body</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl">
            <span className="font-medium">Wednesday</span>
            <span className="text-blue-400 font-semibold">Full Body</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl">
            <span className="font-medium">Friday</span>
            <span className="text-blue-400 font-semibold">Full Body</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl">
            <span className="font-medium">Saturday</span>
            <span className="text-green-400 font-semibold">Light Cardio</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-xl">
            <span className="font-medium">Other Days</span>
            <span className="text-zinc-500 font-semibold">Rest</span>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold mb-3">About</h2>
        <p className="text-zinc-400 leading-relaxed">
          This app helps you track your 12-month workout program. Stay consistent, track your progress, and reach your fitness goals.
        </p>
      </div>
    </main>
  );
}
