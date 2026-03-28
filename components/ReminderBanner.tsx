'use client';

import { useState, useEffect } from 'react';
import { WorkoutData } from '@/lib/storage';
import { requestNotificationPermission, showWorkoutReminder, scheduleWorkoutReminder, playNotificationSound } from '@/lib/notifications';

interface Props {
  workout: WorkoutData | null;
}

export default function ReminderBanner({ workout }: Props) {
  const [showReminder, setShowReminder] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  useEffect(() => {
    // Check notification permission
    if ('Notification' in window) {
      setNotificationEnabled(Notification.permission === 'granted');
    }

    const checkTime = () => {
      const now = new Date();
      const hour = now.getHours();
      
      // Show reminder after 7 PM if workout not completed
      if (hour >= 19 && workout && !workout.results) {
        setShowReminder(true);
      } else {
        setShowReminder(false);
      }
    };

    checkTime();
    const interval = setInterval(checkTime, 60000);

    // Schedule notification at 7 PM
    const cleanup = scheduleWorkoutReminder(() => {
      if (workout && !workout.results) {
        showWorkoutReminder();
      }
    });

    return () => {
      clearInterval(interval);
      cleanup();
    };
  }, [workout]);

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission();
    setNotificationEnabled(granted);
    if (granted) {
      // Play sound as test
      playNotificationSound();
      
      // Show success message
      setTimeout(() => {
        alert('✅ Notifikasi diaktifkan! Kamu akan dapat reminder jam 7 malam dengan suara.');
      }, 100);
    }
  };

  const handleTestSound = () => {
    playNotificationSound();
  };

  if (!showReminder) {
    return !notificationEnabled && 'Notification' in window ? (
      <div className="card bg-gradient-to-br from-blue-900/50 to-blue-950/50 p-5 border-blue-800/50">
        <div className="flex items-start gap-4">
          <span className="text-3xl">🔔</span>
          <div className="flex-1">
            <p className="font-bold mb-1">Enable Notifications</p>
            <p className="text-sm text-blue-200 mb-4">Get daily reminders at 7 PM with sound alerts.</p>
            <div className="flex gap-2">
              <button
                onClick={handleEnableNotifications}
                className="flex-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                Enable Now
              </button>
              <button
                onClick={handleTestSound}
                className="bg-blue-800 hover:bg-blue-700 active:bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 active:scale-[0.98]"
                title="Test sound"
              >
                🔊
              </button>
            </div>
          </div>
        </div>
      </div>
    ) : notificationEnabled ? (
      <div className="card bg-gradient-to-br from-green-900/30 to-green-950/30 p-4 border-green-800/50">
        <div className="flex items-center gap-3">
          <span className="text-2xl">✅</span>
          <div className="flex-1">
            <p className="text-sm font-medium text-green-400">Notifications enabled</p>
          </div>
          <button
            onClick={handleTestSound}
            className="bg-green-800 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm transition"
          >
            Test 🔊
          </button>
        </div>
      </div>
    ) : null;
  }

  return (
    <div className="card bg-gradient-to-br from-amber-900/50 to-amber-950/50 p-5 border-amber-800/50">
      <div className="flex items-start gap-4">
        <span className="text-3xl">⏰</span>
        <div className="flex-1">
          <p className="font-bold mb-1">Don't forget your workout!</p>
          <p className="text-sm text-amber-200">Complete today's exercises to maintain your streak.</p>
        </div>
        <button
          onClick={() => setShowReminder(false)}
          className="text-amber-400 hover:text-amber-200 text-xl transition"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
