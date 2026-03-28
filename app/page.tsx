'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { getWorkoutType } from '@/lib/workout';
import { dbService } from '@/lib/db';
import { WorkoutData } from '@/lib/storage';
import WorkoutCard from '@/components/WorkoutCard';
import PhaseCard from '@/components/PhaseCard';

export default function Home() {
  const [todayWorkout, setTodayWorkout] = useState<WorkoutData | null>(null);
  const [loading, setLoading] = useState(true);
  const today = format(new Date(), 'yyyy-MM-dd');
  const workoutType = getWorkoutType(new Date());

  useEffect(() => {
    loadTodayWorkout();
  }, []);

  const loadTodayWorkout = async () => {
    const workouts = await dbService.getWorkouts();
    const existing = workouts.find(w => w.date === today);
    
    if (existing) {
      setTodayWorkout(existing);
    } else {
      const newWorkout: WorkoutData = {
        date: today,
        type: workoutType,
        exercises: {
          pushups: false,
          squats: false,
          planks: false,
        },
      };
      setTodayWorkout(newWorkout);
    }
    setLoading(false);
  };

  const handleExerciseToggle = (exerciseId: string) => {
    if (!todayWorkout) return;
    
    setTodayWorkout({
      ...todayWorkout,
      exercises: {
        ...todayWorkout.exercises,
        [exerciseId]: !todayWorkout.exercises[exerciseId as keyof typeof todayWorkout.exercises],
      },
    });
  };

  const handleSaveResults = async (results: { pushups: number; squats: number; plankDuration: number }) => {
    if (!todayWorkout) return;
    
    const updated = {
      ...todayWorkout,
      results,
    };
    
    await dbService.saveWorkout(updated);
    setTodayWorkout(updated);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  return (
    <main className="max-w-md mx-auto px-4 py-6 space-y-4">
      <div className="mb-6">
        <p className="text-sm text-zinc-500 uppercase tracking-wide mb-1">
          {format(new Date(), 'EEEE, MMMM d')}
        </p>
        <h1 className="text-4xl font-bold">Today's Workout</h1>
      </div>
      
      <PhaseCard />
      
      {todayWorkout && (
        <WorkoutCard
          workout={todayWorkout}
          onExerciseToggle={handleExerciseToggle}
          onSaveResults={handleSaveResults}
        />
      )}
    </main>
  );
}
