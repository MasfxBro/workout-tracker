import { format, differenceInDays, parseISO } from 'date-fns';

export type WorkoutType = 'fullbody' | 'cardio' | 'rest';

export const getWorkoutType = (date: Date): WorkoutType => {
  const day = date.getDay();
  // Monday=1, Wednesday=3, Friday=5, Saturday=6
  if (day === 1 || day === 3 || day === 5) return 'fullbody';
  if (day === 6) return 'cardio';
  return 'rest';
};

export const getExercises = (type: WorkoutType) => {
  if (type === 'fullbody') {
    return [
      { id: 'pushups', name: 'Push-ups', hasReps: true },
      { id: 'squats', name: 'Squats', hasReps: true },
      { id: 'planks', name: 'Plank', hasReps: false, hasDuration: true },
    ];
  }
  if (type === 'cardio') {
    return [
      { id: 'cardio', name: 'Light Cardio (20 min)', hasReps: false },
    ];
  }
  return [];
};

export const calculateStreak = (workouts: any[]): number => {
  if (workouts.length === 0) return 0;
  
  const sortedDates = workouts
    .map(w => parseISO(w.date))
    .sort((a, b) => b.getTime() - a.getTime());
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sortedDates.length; i++) {
    const workoutDate = sortedDates[i];
    workoutDate.setHours(0, 0, 0, 0);
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - streak);
    
    if (workoutDate.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export const getCurrentPhase = (startDate: string): { phase: number; monthInPhase: number } => {
  const start = parseISO(startDate);
  const now = new Date();
  const monthsElapsed = Math.floor(differenceInDays(now, start) / 30);
  
  const phase = Math.min(Math.floor(monthsElapsed / 3) + 1, 4);
  const monthInPhase = (monthsElapsed % 3) + 1;
  
  return { phase, monthInPhase };
};
